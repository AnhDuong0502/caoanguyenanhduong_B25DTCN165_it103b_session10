let squad = [

    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },

    { id: 2, name: "Tran Van B", goals: 5,  position: "MF" },

    { id: 3, name: "Le Van C",   goals: 0,  position: "DF" },

    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },

    { id: 5, name: "Dang Van E", goals: 0,  position: "GK" }

];

let choice;
function displayplayers(squad){
    squad.forEach(player => {
        console.log(`Mã ${player.id}-[${player.name}]-(${player.position}):(${player.goals}) `);
    });
}
function pushplayer(){
    let newname = prompt("Nhập tên cầu thủ mới:");
    let goals = +prompt("Nhập số bàn thắng:");
    let position = prompt("Nhập vị trí:");
    let newplayer={
        id:squad[squad.length-1].id+1,
        name:newname,
        goals:goals,
        position:position,
    }
    squad.push(newplayer);
    alert(`Đã thêm thành công cầu thủ`)

}
function findid(){
    let playerId=+prompt(`Nhập ID cầu thủ cần xem`);
    let idneedfind=squad.find(player=>player.id===playerId);
    if(idneedfind){
        console.log(`Mã ${idneedfind.id}-[${idneedfind.name}]-(${idneedfind.position}):(${idneedfind.goals}`);
    }else{
        alert(`Không tìm thấy`);
    }
}
function updategoal(){
    let playerId=+prompt(`Nhập ID cầu thủ cần xem`);
    let goal=squad.find(player=>player.id===playerId);
    if(goal){
        goal.goals+=1;
        alert(`Đã cập nhật bàn thắng cho cầu thủ ${goal.name} thành ${goal.goals}`)
    }
}
function soldplayer(){
     let playerId=+prompt(`Nhập ID cầu thủ cần bán`);
     let newarr=squad.findIndex(player=>player.id===playerId);
     if(newarr!==-1){
        squad.splice(newarr,1);
         alert(`Đã bán cầu thủ  thành công`);
     }
}
do{ 
    choice = +prompt(
`--- FOOTBALL MANAGER PRO ---

1. Xem đội hình

2. Thêm cầu thủ

3. Tìm kiếm (theo ID)

4. Cập nhật bàn thắng

5. Xóa cầu thủ (Chuyển nhượng)

0. Thoát`);

switch(choice){
    case 1:
        displayplayers(squad);
        break;
    case 2:
        pushplayer();
        break;
    case 3:
        findid();
        break;
    case 4:
        updategoal();
        break;
    case 5:
        soldplayer();
        break;
    case 0:
        alert(`See you later:`)
        break;
}
}while(choice!==0);
