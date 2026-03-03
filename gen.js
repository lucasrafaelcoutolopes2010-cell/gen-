const { ApplicationCommandType, EmbedBuilder } = require("discord.js");
const { QuickDB } = require("quick.db");
const db = new QuickDB();
const dbs = require("../Sql/DataBase.json");
const fs = require("fs");
const path = require("path");

module.exports = {
    name: "gen",
    description: "[+] Gerar contas",
    type: ApplicationCommandType.ChatInput,

    run: async (client, interaction, args) => {
        try {
            // Verifica o usuário na interação
            const user = interaction.user || interaction.member?.user;
            if (!user) {
                return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor("RED")
                            .setDescription("<:errei:1284974936590647366> Não foi possível identificar o usuário."),
                    ],
                    ephemeral: true,
                });
            }

            // Verifica se o canal é permitido para geração de contas
            const genchannel = await db.get(`genchannel_${interaction.guild.id}`);
            if (!genchannel || interaction.channel.id !== genchannel) {
                return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor(dbs.dbs.TMylXbXTWz.color)
                            .setDescription("<:errei:1284974936590647366>・Esse canal não está configurado para gerar contas."),
                    ],
                    ephemeral: true,
                });
            }

            // Verifica se o serviço foi especificado
            const service = args[0];
            if (!service) {
                return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor(dbs.dbs.TMylXbXTWz.color)
                            .setDescription("<:errei:1284974936590647366>・É necessário consultar meu estoque para gerar o serviço."),
                    ],
                    ephemeral: true,
                });
            }

            // Verifica se o arquivo do serviço existe
            const filePath = path.join(__dirname, "../typings", `${service}.txt`);
            if (!fs.existsSync(filePath)) {
                return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor(dbs.dbs.TMylXbXTWz.color)
                            .setDescription("<:errei:1284974936590647366>・Serviço selecionado não existe ou está sem estoque."),
                    ],
                    ephemeral: true,
                });
            }

            // Lê o arquivo do serviço e separa os dados
            const data = fs.readFileSync(filePath, "utf-8").split("\n").filter(line => line.trim() !== "");
            if (data.length === 0) {
                return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor(dbs.dbs.TMylXbXTWz.color)
                            .setDescription("<:errei:1284974936590647366>・Serviço selecionado está sem estoque."),
                    ],
                    ephemeral: true,
                });
            }

            // Obtém a primeira linha do arquivo (a conta) e o restante
            const firstLine = data[0];
            const remainingData = data.slice(1).join("\n");

            // Tenta enviar a conta para o usuário via DM
            await user.send({
                embeds: [
                    new EmbedBuilder()
                        .setColor(dbs.dbs.TMylXbXTWz.color)
                        .setImage("https://media.discordapp.net/attachments/1323769392617492613/1324811505429909544/GERADORFREE.png?ex=6779825c&is=677830dc&hm=0122025ca06caa56fec17561e30c1772ec3d9cb161a4a8f54682944a8a4d2dda&=&format=webp&quality=lossless")
                        .setTitle("Serviço Gerado com Sucesso!")
                        .setFooter({ text: "Caso Quiser ter esse bot em seu servidor entre em https://discord.gg/ryzen" })
                        .addFields(
                            { name: "Serviço Escolhido", value: `\`${service}\``, inline: true },
                            { name: "Serviço Gerado Abaixo:", value: `\`\`\`${firstLine}\`\`\``, inline: false },
                        ),
                ],
            }).catch(err => {
                console.error("Erro ao enviar DM:", err.message);
                return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor("RED")
                            .setDescription("<:errei:1284974936590647366> Não foi possível enviar a mensagem privada. Verifique se você tem DMs ativadas."),
                    ],
                    ephemeral: true,
                });
            });

            // Atualiza o arquivo removendo a primeira linha (a conta usada)
            fs.writeFileSync(filePath, remainingData, "utf-8");

            // Confirma a geração do serviço no canal
            return interaction.reply({
                embeds: [
                    new EmbedBuilder()
                        .setColor(dbs.dbs.TMylXbXTWz.color)
                        .setTitle("Serviço Gerado com Sucesso!")
                        .setImage("https://media.discordapp.net/attachments/1323769392617492613/1324811505429909544/GERADORFREE.png?ex=6779825c&is=677830dc&hm=0122025ca06caa56fec17561e30c1772ec3d9cb161a4a8f54682944a8a4d2dda&=&format=webp&quality=lossless")
                        .setDescription("**Agradecemos por utilizar nosso serviço! Lembre-se de que algumas contas podem não funcionar corretamente pois algumas sao uncheacks, confira seu Privado e Resgate sua Conta Boa Sorte!**"),
                ],
                ephemeral: true,
            });
        } catch (error) {
            // Loga erros inesperados
            console.error("Erro ao executar o comando 'gen':", error);
            return interaction.reply({
                embeds: [
                    new EmbedBuilder()
                        .setColor("RED")
                        .setDescription("<:errei:1284974936590647366> Ocorreu um erro ao executar o comando."),
                ],
                ephemeral: true,
            });
        }
    },
};
