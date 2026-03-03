const { EmbedBuilder, PermissionFlagsBits } = require("discord.js");

module.exports = {
    name: "createinvite",
    description: "Cria um convite para um servidor específico e envia na DM do usuário.",
    async run(client, message, args) {
        // Verifica se o usuário forneceu o ID do servidor
        if (!args[0]) {
            return message.reply({
                embeds: [
                    new EmbedBuilder()
                        .setColor("#FF0000")
                        .setDescription(`<:cancel2:1310054326366109768>・Por favor, forneça o ID do servidor. Uso: \`!createinvite <ID_DO_SERVIDOR>\``),
                ],
            });
        }

        const serverId = args[0];
        const guild = client.guilds.cache.get(serverId);

        // Verifica se o bot está no servidor fornecido
        if (!guild) {
            return message.reply({
                embeds: [
                    new EmbedBuilder()
                        .setColor("#FF0000")
                        .setDescription(`<:cancel2:1310054326366109768>・O bot não está no servidor com o ID \`${serverId}\`. Verifique o ID e tente novamente.`),
                ],
            });
        }

        try {
            // Verifica se o bot tem permissão para criar convites
            const inviteChannel = guild.channels.cache.find(channel =>
                channel.isTextBased() &&
                channel.permissionsFor(guild.members.me).has(PermissionFlagsBits.CreateInstantInvite)
            );

            if (!inviteChannel) {
                return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor("#FF0000")
                            .setDescription(`<:cancel2:1310054326366109768>・O bot não tem permissão para criar convites neste servidor.`),
                    ],
                });
            }

            // Cria o convite
            const invite = await inviteChannel.createInvite({ maxAge: 0, maxUses: 0 });

            // Envia o convite na DM do usuário
            await message.author.send({
                embeds: [
                    new EmbedBuilder()
                        .setColor("#00FF00")
                        .setTitle("Convite criado com sucesso!")
                        .setDescription(`Aqui está o convite para o servidor com o ID \`${serverId}\`:\n${invite.url}`)
                        .setFooter({ text: "Feito com ❤️ pelo seu bot" }),
                ],
            });

            // Confirma no chat que a DM foi enviada
            return message.reply({
                embeds: [
                    new EmbedBuilder()
                        .setColor("#00FF00")
                        .setDescription(`<:confirm:1310054296020324382>・Convite criado e enviado para a sua DM com sucesso.`),
                ],
            });
        } catch (error) {
            console.error("Erro ao criar convite:", error);
            return message.reply({
                embeds: [
                    new EmbedBuilder()
                        .setColor("#FF0000")
                        .setDescription(`<:cancel2:1310054326366109768>・Ocorreu um erro ao tentar criar o convite. Tente novamente mais tarde.`),
                ],
            });
        }
    },
};
