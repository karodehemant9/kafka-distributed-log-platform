module.exports = function registerShutdown(name, client) {
  async function shutdown() {
    console.log(`${name} shutting down...`);

    await client.disconnect();

    process.exit(0);
  }

  process.on("SIGINT", shutdown);

  process.on("SIGTERM", shutdown);
};
