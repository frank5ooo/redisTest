import { createClient } from "redis";

async function main() {
  const redis = createClient({
    url: "redis://localhost:6379",
  });

  redis.on("error", (err) => console.log("Redis Client Error", err));

  await redis.connect();
  console.log("Connection to server successfully");

  redis.lPush("tutorial-list", "Redis tutorial");
  redis.lPush("tutorial-list", "Mongodb");
  redis.lPush("tutorial-list", "Mysql");

  const list = redis.lRange("tutorial-list", 0,2);
  
  const value = await redis.get("tutorial-name");
  console.log("Stored string in redis::", list);

  await redis.disconnect();
}

main();
