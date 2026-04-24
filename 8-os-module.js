const os = require('os')

// info about current user

const user = os.userInfo()
console.log(user)

// method returns the uptime of the system in seconds
console.log(`the uptime of the system is ${os.uptime()} seconds`)

const currentOs = {
    name:os.type(),
    release:os.release(),
    totalmem:os.totalmem(),
    freemem:os.freemem(),

}
console.log(currentOs)