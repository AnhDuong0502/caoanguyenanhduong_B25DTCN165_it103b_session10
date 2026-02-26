const player = {
    name:'Messi',
    position:'Forward',
    age:36,
    goals:25,
    assists:15,
};
function showPlayerInfo(player){
    console.log(player);
    console.log(`Tổng số bàn thắng và số kiến tạo: ${player.goals + player.assists}`);
};
showPlayerInfo(player);