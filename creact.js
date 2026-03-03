const { ApplicationCommandType, PermissionFlagsBits, EmbedBuilder, ApplicationCommandOptionType, ActionRowBuilder } = require("discord.js");
const { QuickDB } = require(`quick.db`);
const db = new QuickDB();
const dbs = require('../Sql/DataBase.json');
const generated = new Set();
const fs = require('fs');
module.exports = {
    name: `creact`,
    description: `[+] Criar produto`,
    type: ApplicationCommandType.ChatInput,

    run: async (client, interaction, args) => {
        // Check if the command user has permission
        if (!interaction.member.permissions.has(PermissionFlagsBits.MoveMembers)) {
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
            if (!args[0]) {
                return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor(`${dbs.dbs.TMylXbXTWz.color}`)
                            .setDescription(`\`⚡\`・É necessário fornecer um nome para o produto.`),
                    ],
                    ephemeral: false
                });
            }

            const productName = args[0];
            const filePath = `${__dirname}/../typings/${productName}.txt`;

            // Check if the product file already exists
            if (fs.existsSync(filePath)) {
                return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor(`${dbs.dbs.TMylXbXTWz.color}`)
                            .setDescription(`\`⚡\`・O produto \`${productName}\` já existe.`),
                    ],
                    ephemeral: false
                });
            }

            // Create the product file
            fs.writeFile(filePath, '', function (error) {
                if (error) {
                    console.error(`Erro ao criar o arquivo do produto: ${error}`);
                    return interaction.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setColor(`${dbs.dbs.TMylXbXTWz.color}`)
                                .setDescription(`\`⚡\`・Erro ao criar o produto \`${productName}\`.`),
                        ],
                        ephemeral: false
                    });
                }

                return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor(`${dbs.dbs.TMylXbXTWz.color}`)
                            .setDescription(`\`<:confirm:1310054296020324382>\`・Produto \`${productName}\` criado com sucesso.`),
                    ],
                    ephemeral: false
                });
            });
        }
    }
};