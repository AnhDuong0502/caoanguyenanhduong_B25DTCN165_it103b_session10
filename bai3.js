let players = [
    { name: "Ronaldo", goals: 30 },
    { name: "Messi", goals: 25 },
    { name: "Neymar", goals: 18 },
    { name: "Mbappe", goals: 13 },
    { name: "Haaland", goals: 0 }
];

function getFilteredTotalGoals(minGoals, teamPlayers){
    let filtered = teamPlayers.filter(player => player.goals >= minGoals);
    let total = filtered.reduce((sum, player) => sum + player.goals, 0);
    return total;
}

// Test theo đề
let result1 = getFilteredTotalGoals(5, players);
console.log(`Tổng các bàn thắng của các cầu thủ đạt đủ chỉ tiêu là : ${result1}`);

let result2 = getFilteredTotalGoals(50, players);
console.log(`Tổng các bàn thắng của các cầu thủ đạt đủ chỉ tiêu là : ${result2}`);