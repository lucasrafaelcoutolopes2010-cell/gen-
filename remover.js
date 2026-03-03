const { ApplicationCommandType, PermissionFlagsBits, EmbedBuilder, EmbedBuilderBuilder } = require("discord.js");
const { QuickDB } = require(`quick.db`);
const db = new QuickDB();
const dbs = require('../Sql/DataBase.json');

module.exports = {
    name: `remover`,
    description: `[+] Expulsar o bot de um servidor específico`,
    type: ApplicationCommandType.ChatInput,

    run: async (client, interaction, args) => {
        if (!interaction.member.permissions.has(PermissionFlagsBits.Administrator)) {
            return interaction.reply({
                embeds: [
                    new EmbedBuilder()
                        .setColor(dbs.dbs.TMylXbXTWz.color)
                        .setDescription(`Desculpe, você não tem permissão para usar este comando.`)
                ],
                ephemeral: true
            });
        } else {
            // Verifica se o argumento é fornecido
            const serverId = args[0];

            if (!serverId) {
                return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor(dbs.dbs.TMylXbXTWz.color)
                            .setDescription(`Por favor, forneça o ID do servidor para expulsar o bot.`)
                    ],
                    ephemeral: true
                });
            }

            // Obtém o objeto do servidor usando o ID fornecido
            const guild = client.guilds.cache.get(serverId);

            if (!guild) {
                return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor(dbs.dbs.TMylXbXTWz.color)
                            .setDescription(`Não consigo encontrar um servidor com o ID fornecido.`)
                    ],
                    ephemeral: true
                });
            }

            try {
                // Expulsar o bot do servidor
                await guild.leave();

                return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor(dbs.dbs.TMylXbXTWz.color)
                            .setDescription(`Bot foi expulso do servidor com sucesso.\nServidor ID: ${guild.id}`)
                    ],
                    ephemeral: true
                });
            } catch (error) {
                console.error(error);
                return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor(dbs.dbs.TMylXbXTWz.color)
                            .setDescription(`Ocorreu um erro ao tentar expulsar o bot do servidor.`)
                    ],
                    ephemeral: true
                });
            }
        }
    }
};
