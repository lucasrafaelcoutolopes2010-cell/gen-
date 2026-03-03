const { ApplicationCommandType, PermissionFlagsBits, EmbedBuilder } = require("discord.js");
const { QuickDB } = require(`quick.db`);
const db = new QuickDB();
const dbs = require('../Sql/DataBase.json')
module.exports = {
    name: `help`,
    description: `[+] Ajuda`,
    type: ApplicationCommandType.ChatInput,

    run: async (client, interaction, args) => {
        if (!interaction.member.permissions.has(PermissionFlagsBits.Administrator)) {
            return interaction.reply({
                embeds: [
                    new EmbedBuilder()
                        .setColor(dbs.dbs.TMylXbXTWz.color)
                        .setDescription(`Desculpe você não está na minha DataBase`)
                ],
                ephemeral: true
            })
        } else {

            return interaction.reply({
                embeds: [
                    new EmbedBuilder()
                        .setColor(dbs.dbs.TMylXbXTWz.color)
                        .setImage("https://media.discordapp.net/attachments/1279615184473948191/1310461785186369536/TEST2.jpg?ex=675db1e4&is=675c6064&hm=557c397634dd49ba6bcd23d4fc672e5463508cbb088cc7e239f431572c5ac795&=&format=webp&width=550&height=309")
                        .setAuthor({ name: `${interaction.guild.name}`, iconURL: interaction.guild.iconURL({ dynamic: true})})
                        .setFooter({text: `${interaction.guild.name}`, iconURL: interaction.guild.iconURL({ dynamic: true})})
                        .setDescription(`# <:autoral_bot:1316474664096370790> Comandos do BOT Gerador\n <:comando:1317177689945276436>・!Gen - Gerar conta\n<:comando:1317177689945276436>・!Stock - Ver o estoque do bot\n<:comando:1317177689945276436>・/Permission - Dê permissão ao canal para gerar contas`)
                ], ephemeral: true
            })
        }
    }
}