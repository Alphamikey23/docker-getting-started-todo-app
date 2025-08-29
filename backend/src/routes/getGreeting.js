const GREETING = ['If you see this, You are lucky', 'What is going on?', 'I love Dockers!', 'Adios'];

module.exports = async (req, res) => {
    res.send({
        greeting: GREETING[Math.floor(Math.random() * GREETING.length)],
    });
};
