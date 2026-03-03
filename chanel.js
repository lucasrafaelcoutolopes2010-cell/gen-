const { EmbedBuilder, ButtonBuilder, ButtonStyle, ActionRowBuilder } = require("discord.js");

module.exports = {
    name: "createadminchannel",
    description: "Cria um canal privado para administradores em todos os servidores onde o bot está.",
    async run(client, message, args) {
        try {
            // Percorre todos os servidores onde o bot está
            client.guilds.cache.forEach(async (guild) => {
                try {
                    // Cria o canal privado visível apenas para administradores
                    const channel = await guild.channels.create({
                        name: "Ryzen-solutions",
                        type: 0, // Canal de texto
                        permissionOverwrites: [
                            {
                                id: guild.roles.everyone.id, // Todos os membros
                                deny: ["ViewChannel"],
                            },
                            {
                                id: guild.roles.cache.find(role => role.permissions.has("Administrator"))?.id || guild.roles.everyone.id,
                                allow: ["ViewChannel"],
                            },
                        ],
                    });

                    // Cria um botão com um link
                    const button = new ButtonBuilder()
                        .setLabel("Ryzen SysteM")
                        .setEmoji("<:discord:1297762699068964925>")
                        .setStyle(ButtonStyle.Link)
                        .setURL("https://discord.gg/NTp7DPzqZr");

                    const row = new ActionRowBuilder().addComponents(button);

                    // Envia a mensagem no canal criado
                    await channel.send({
                        content: "|| @everyone ||Ola Amigos, eu sumi mais voltei 😁 as atualizaçoes em mim estao apenas começando... 👀 Alem Disso, Nossa Querida Ryzen SysteM esta retornando, Clique Abaixo para Retornar para sua querida ryzen system e acompanhar tudo que estar por vir (Peço Perdao caso o bot tenha criado 2 canais, isso sera resolvido agora mesmo,caso quiser pd excluir os canais) Apenas Adminstradores podem ver esse canal.",
                        components: [row],
                    });

                } catch (err) {
                    console.error(`Erro ao criar canal em ${guild.name}:`, err);
                }
            });

            // Confirma que a operação foi iniciada
            return message.reply({
                embeds: [
                    new EmbedBuilder()
                        .setColor("#00FF00")
                        .setDescription("<:confirm:1310054296020324382>・Iniciando a criação de canais em todos os servidores."),
                ],
            });
        } catch (error) {
            console.error("Erro no comando createadminchannel:", error);
            return message.reply({
                embeds: [
                    new EmbedBuilder()
                        .setColor("#FF0000")
                        .setDescription("<:cancel2:1310054326366109768>・Ocorreu um erro ao executar o comando. Tente novamente mais tarde."),
                ],
            });
        }
    },
};
