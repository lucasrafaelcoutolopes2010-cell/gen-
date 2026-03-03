const client = require("../../index");
const { ActivityType } = require('discord.js')
const chalk = require("chalk");

module.exports = {
  name: 'ready',
  once: true,

  /**
   * @param {Client} client 
   */
  async execute(client) {

    let status = [
      `Ryzen Solutions 💜`,
    ],
      i = 0
    setInterval(() => {
      client.user.setActivity(`${status[i++ % status.length]}`, {
        name: 'Ryzen Solutions 💜',
        type: ActivityType.Streaming,
        url: 'https://www.twitch.tv/kallyseven1'
      })
    }, 10000);
    console.log((`
📌・Connect
📌・SQL
⚡・Commands Load
🗽・Script Success
`));
  }
}