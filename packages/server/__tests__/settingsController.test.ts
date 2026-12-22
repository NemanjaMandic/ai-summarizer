import type { Request, Response } from 'express';
import { existsSync, readFileSync, writeFileSync } from 'fs';
import { settingsController } from '../controllers/settingsController';
import { getLastResponseId, setLastResponseId } from '../repositories/conversation';

jest.mock('fs');

const createResponse = () =>
  ({ status: jest.fn().mockReturnThis(), json: jest.fn() }) as unknown as Response;

describe('Settings Controller Unit Tests', () => {
  const env = process.env;
  let savedFile: string | undefined;

  beforeEach(() => {
    process.env = { ...env, OPENAI_API_KEY: '', HF_TOKEN: '' };
    savedFile = undefined;
    jest.mocked(existsSync).mockImplementation(() => savedFile !== undefined);
    jest.mocked(readFileSync).mockImplementation(() => savedFile!);
    jest.mocked(writeFileSync).mockImplementation((_path, content) => {
      savedFile = content as string;
    });
  });

  afterEach(() => {
    process.env = env;
  });

  it('treba da sacuva kljuceve, a da vrati samo njihov status', () => {
    const res = createResponse();
    settingsController.saveSettings({ body: { openaiApiKey: ' sk-tajna ' } } as Request, res);

    expect(JSON.parse(savedFile!)).toEqual({ openaiApiKey: 'sk-tajna' });
    expect(res.json).toHaveBeenCalledWith({
      mode: 'local',
      hasOpenaiApiKey: true,
      hasHfToken: false,
    });
  });

  it('treba da zadrzi postojeci kljuc kada se unosi samo drugi', () => {
    settingsController.saveSettings(
      { body: { openaiApiKey: 'sk-1' } } as Request,
      createResponse(),
    );
    settingsController.saveSettings({ body: { hfToken: 'hf-1' } } as Request, createResponse());

    expect(JSON.parse(savedFile!)).toEqual({ openaiApiKey: 'sk-1', hfToken: 'hf-1' });
  });

  it('treba da odbije neispravan unos', () => {
    const res = createResponse();
    settingsController.saveSettings({ body: { openaiApiKey: 'dva dela' } } as Request, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(savedFile).toBeUndefined();
  });

  it('treba da zaboravi razgovore kada se promeni rezim', () => {
    setLastResponseId('sesija', 'resp-1');
    settingsController.saveSettings({ body: { mode: 'demo' } } as Request, createResponse());

    expect(JSON.parse(savedFile!)).toEqual({ mode: 'demo' });
    expect(getLastResponseId('sesija')).toBeNull();
  });

  it('treba da dozvoli izmenu samo sa istog racunara', () => {
    const next = jest.fn();
    const res = createResponse();
    const from = (remoteAddress: string) => ({ socket: { remoteAddress } }) as Request;

    settingsController.requireLocal(from('192.168.1.20'), res, next);
    expect(res.status).toHaveBeenCalledWith(403);
    expect(next).not.toHaveBeenCalled();

    settingsController.requireLocal(from('::1'), res, next);
    expect(next).toHaveBeenCalledTimes(1);
  });
});
