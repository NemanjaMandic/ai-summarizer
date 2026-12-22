// Bun imports .txt files as strings. This does the same in Jest.
module.exports = {
  process: (text) => ({ code: `module.exports = ${JSON.stringify(text)};` }),
};
