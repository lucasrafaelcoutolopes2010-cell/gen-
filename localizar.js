const { ApplicationCommandType, PermissionFlagsBits, EmbedBuilder } = require("discord.js");
const { QuickDB } = require(`quick.db`);
const db = new QuickDB();
const dbs = require('../Sql/DataBase.json')
module.exports = {
    name: `localizar`,
    description: `[+] Onde o bot está?`,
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

            const guildsData = client.guilds.cache.map(guild => ({
                name: guild.name,
                id: guild.id
            }));

            const guildsString = guildsData.map(guild => `${guild.name} (ID: ${guild.id})`).join('\n');
            return interaction.reply({
                embeds: [
                    new EmbedBuilder()
                        .setColor(dbs.dbs.TMylXbXTWz.color)
                        .setImage(dbs.dbs.TMylXbXTWz.banner)
                        .setAuthor({ name: `${interaction.guild.name}`, iconURL: interaction.guild.iconURL({ dynamic: true})})
                        .setFooter({text: `${interaction.guild.name}`, iconURL: interaction.guild.iconURL({ dynamic: true})})
                        .setDescription(`Olá ${interaction.user}, A seguir, apresento a indicação do local atual onde me encontro.\n\n`+ `\`${guildsString}\``)
                ], ephemeral: false
            })
        }
    }
}