const dns = require("dns").promises;

async function test() {
  try {
    const result = await dns.resolveSrv(
      "_mongodb._tcp.cluster0.lk9srs6.mongodb.net"
    );
    console.log(result);
  } catch (e) {
    console.error(e);
  }
}

test();