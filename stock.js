const { ApplicationCommandType, PermissionFlagsBits, EmbedBuilder, ApplicationCommandOptionType } = require("discord.js");
const { QuickDB } = require(`quick.db`);
const db = new QuickDB();
const dbs = require('../Sql/DataBase.json');
const generated = new Set();
const fs = require('fs');

module.exports = {
    name: `stock`,
    description: `[+] Ver estoque`,
    type: ApplicationCommandType.ChatInput,

    run: async (client, interaction, args) => {
        if (!interaction.member.permissions.has(PermissionFlagsBits.AddReactions)) {
            return interaction.reply({
                embeds: [
                    new EmbedBuilder()
                        .setColor(`${dbs.dbs.TMylXbXTWz.color}`)
                        .setAuthor({
                            name: `Desculpe você não está no meu banco de dados.`,
                            iconURL: `https://media.discordapp.net/attachments/1065442087711014912/1172341453553406042/Badge_Supports_Commands.png?ex=6569318f&is=6556bc8f&hm=d5a2403e9891de7d848eeac66bfeb8021e6615644549f7f763c3a0266634873a&=&format=webp`
                        }),
                ],
                ephemeral: true
            });
        } else {
            const stock = [];
            const embed = new EmbedBuilder();

            fs.readdir(`${__dirname}/../typings/`, function (err, files) {
                if (err) return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor(`${dbs.dbs.TMylXbXTWz.color}`)
                            .setDescription(`<:cancel2:1310054326366109768>・Não consegui me conectar ao banco de dados das contas.`)
                    ],
                    ephemeral: true
                });

                files.forEach(function (file) {
                    if (!file.endsWith('.txt')) return;
                    stock.push(file);
                });

                stock.forEach(async function (data) {
                    const acc = fs.readFileSync(`${__dirname}/../typings/${data}`, 'utf-8');
                    const lines = [];
                    acc.split(/\r?\n/).forEach(function (line) {
                        lines.push(line);
                    });
                    embed.addFields({ name:` ${dbs.emojis.alls["estoque-gen"]}  ${data.replace('.txt', '')}:`, value: `\`\`\`${lines.length} Produto(s)\`\`\``, inline: true });
                    embed.setImage(`https://media.discordapp.net/attachments/1323768562208215040/1324815018289660034/Stockzin.png?ex=677985a2&is=67783422&hm=31902ecc21e3fce7c1b9647d7fd1f57930315a632c6c9fcda6dc30e501978334&=&format=webp&quality=lossless`)
                    embed.setColor(`${dbs.dbs.TMylXbXTWz.color}`)
                });

                interaction.channel.send({ embeds: [embed] });
            });
        }
    }
};
