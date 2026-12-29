export function createRoomBus({ client, url, anonKey, topic, token, onMessage, fetcher = fetch }) {
    let channel = null;
    return {
        async connect() {
            await client.realtime.setAuth(await token());
            channel = client.channel(topic, { config: { private: true } });
            await new Promise((ok, no) => {
                channel.on("broadcast", { event: "msg" }, (e) => onMessage(e.payload))
                    .subscribe((s) => {
                    if (s === "SUBSCRIBED")
                        ok();
                    else if (s === "CHANNEL_ERROR" || s === "TIMED_OUT")
                        no(new Error("bus_" + s.toLowerCase()));
                });
            });
        },
        async send(d) {
            const r = await fetcher(url + "/rest/v1/rpc/room_send", {
                method: "POST",
                headers: { apikey: anonKey, Authorization: "Bearer " + (await token()), "Content-Type": "application/json" },
                body: JSON.stringify({ payload: d }),
            });
            if (!r.ok)
                throw new Error("bus_send_" + r.status);
        },
        async disconnect() {
            if (channel)
                await client.removeChannel(channel);
            channel = null;
        },
    };
}
