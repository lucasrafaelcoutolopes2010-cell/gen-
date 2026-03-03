const { ApplicationCommandType, PermissionFlagsBits, EmbedBuilder } = require("discord.js");
const { QuickDB } = require(`quick.db`);
const db = new QuickDB();
const dbs = require('../Sql/DataBase.json')
module.exports = {
    name: `permission`,
    description: `[+] Configurar canal de contas`,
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

            let canal = interaction.channel.id
            await db.set(`genchannel_${interaction.guild.id}`, canal);



            return interaction.reply({
                embeds: [
                    new EmbedBuilder()
                        .setColor(dbs.dbs.TMylXbXTWz.color)
                        .setDescription(`<:amazing_check:1313192867283337247> Configurado com sucesso,agora todos que conseguem digitar nesse canal tera acesso ao Gerador`)
                ], ephemeral: true
            })
        }
    }
}