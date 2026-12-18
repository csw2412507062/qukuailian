const express = require('express');
const cors = require('cors');
const vorpal = require('vorpal');
const Blockchain = require('./Blockchain');

const blockchain = new Blockchain();
const PORT = 3000;

// 启动 http 服务，向外提供区块链数据
const app = express();
app.use(cors());
app.use(express.json());

// 查询整条链
app.get('/blocks', (req, res) => {
  res.send(blockchain.get());
});

// 挖矿
app.post('/mine', (req, res) => {
  blockchain.mine(req.body.data);
  res.redirect('/blocks');
});

app.listen(PORT, () => {
  console.log(`监听端口 ${PORT}`);
});

// 命令行交互
const cli = vorpal();

cli
  .command('mine <data>', '挖掘一个新的区块')
  .action(function (args, callback) {
    blockchain.mine(args.data);
    this.log(`新区块已挖出: ${JSON.stringify(blockchain.getLatestBlock())}`);
    callback();
  });

cli
  .command('chain', '查看整条区块链')
  .action(function (args, callback) {
    this.log(JSON.stringify(blockchain.get(), null, 2));
    callback();
  });

cli
  .delimiter('blockchaindemo =>')
  .show();
