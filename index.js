const express = require('express');
const app = express();
const port = 3000;
const { Sequelize, DataType, DataTypes } = require('sequelize');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: 'database.sqlite'
});

const Comments = sequelize.define('Comments', {
    content: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

(async () => {
    await Comments.sync({ force: true });
    console.log("The table for the User model was Just (re)created!");
})();
let comments = [];  // 댓글데이터가 담기는 배열을 comments 변수에 저장
                    // 댓글이 등록될 때마다  데이터가 변경되므로 변수상자 let 사용
app.use(express.urlencoded({ extended: true}));
app.set('view engine', 'ejs');
app.get('/', async (req, res) => {    // findAll() 함수로 데이터 조회
    const comments = await Comments.findAll();
    res.render('index', { comments: comments});
});                                   // comments 테이블의 데이터를 조회하여 comments 변수에 넣기

app.post('/create', async (req, res) => {
    console.log(req.body);
    const { content } = req.body;   // content를 name으로 갖는 데이터 가져오기
    const comments = await Comments.create({ content: content});    // content 데이터를 comments 테이블의 content 칼럼에 입력하여 데이터 생성
    console.log(comments.id);
  //  comments.push(content);         // comments 배열에 데이터 넣어주기
    res.redirect('/');              // post 요청이 정상 처리되면 '/'경로로 페이지 이동
});

app.post('/update/:id', async (req, res) => {
    console.log(req.params);
    console.log(req.body);
    const {id} = req.params;
    const {content} = req.body;
    await Comments.update({ content: content}, {
        where: {
            id: id
        }
    });
    res.redirect('/');
});

app.post('/delete/:id', async (req, res) => {
    console.log(req.params);
    const {id} = req.params;
    await Comments.destroy({
        where: {
            id: id
        }
    });
    res.redirect('/');
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});