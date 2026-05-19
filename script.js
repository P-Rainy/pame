// 游戏数据
let gameData = {
    pet: {
        type: '🐱',
        name: '小猫咪',
        accessories: {
            hat: '',
            clothes: '',
            face: ''
        }
    },
    stats: {
        love: 70,
        mood: 80
    },
    bailey: 100,
    tasks: [
        { id: 1, name: '抚摸宠物5次', progress: 3, total: 5, reward: { bailey: 20 }, completed: false },
        { id: 2, name: '喂养宠物3次', progress: 1, total: 3, reward: { bailey: 30 }, completed: false },
        { id: 3, name: '完成消消乐1局', progress: 0, total: 1, reward: { bailey: 50 }, completed: false },
        { id: 4, name: '完成钢琴块1局', progress: 0, total: 1, reward: { bailey: 50 }, completed: false },
        { id: 5, name: '制作3道菜', progress: 1, total: 3, reward: { bailey: 40 }, completed: false }
    ],
    inventory: {
        foods: ['🍖', '🍎', '🥛', '🍰'],
        accessories: ['🎩', '👑', '🎀', '🕶️', '👔', '👗', '🌈', '🎈'],
        furnitures: ['🏠', '🪑', '🪞', '🌸']
    }
};

// 暖心台词库
const warmMessages = [
    '谢谢你陪我~',
    '你真好呀！',
    '我超喜欢你的！',
    '和你在一起真开心~',
    '喵~ (≧∀≦)ﾉ',
    '有你在真好~',
    '我最喜欢你了！',
    '今天也是幸福的一天~',
    '我们永远在一起吧！',
    '你是最好的主人！'
];

// 页面元素
const pages = {
    home: document.querySelector('.page-home'),
    create: document.querySelector('.page-create'),
    game: document.querySelector('.page-game'),
    match: document.querySelector('.page-match'),
    piano: document.querySelector('.page-piano'),
    cook: document.querySelector('.page-cook'),
    dress: document.querySelector('.page-dress'),
    tasks: document.querySelector('.page-tasks'),
    backpack: document.querySelector('.page-backpack')
};

// 初始化
function init() {
    showPage('home');
    loadGameData();
    initAutoActions();
}

// 显示页面
function showPage(pageName) {
    Object.values(pages).forEach(page => {
        page.classList.remove('active');
    });
    if (pages[pageName]) {
        pages[pageName].classList.add('active');
    }
}

// 加载游戏数据
function loadGameData() {
    const saved = localStorage.getItem('petGameData');
    if (saved) {
        gameData = JSON.parse(saved);
    }
    updateStatsDisplay();
    updateTasksDisplay();
    updateBackpackDisplay();
}

// 保存游戏数据
function saveGameData() {
    localStorage.setItem('petGameData', JSON.stringify(gameData));
    // 更新所有页面的数据显示
    if (document.querySelector('.cook-bailey')) {
        document.querySelector('.cook-bailey').textContent = '🐚 ' + gameData.bailey;
    }
    if (document.querySelector('.backpack-bailey')) {
        document.querySelector('.backpack-bailey').textContent = gameData.bailey;
    }
}

// 首页跳转
function goToCreatePet() {
    showPage('create');
}

// 返回首页
function goHome() {
    showPage('home');
}

// 创建宠物页面
const petTypes = ['🐱', '🐶', '🐰', '🐹', '🐢', '🦊', '🐼', '🐧', '🐬', '🐨', '🦙', '🐸'];
const petNames = ['小猫咪', '小狗狗', '小兔子', '小仓鼠', '小乌龟', '小狐狸', '小熊猫', '小企鹅', '小海豚', '小树懒', '小羊驼', '小青蛙'];
const petImages = [
    'https://neeko-copilot.bytedance.net/api/text2image?prompt=cute%20cartoon%20cat%20sitting%20kawaii%20style%20fluffy%20white%20background&image_size=square',
    'https://neeko-copilot.bytedance.net/api/text2image?prompt=cute%20cartoon%20dog%20sitting%20kawaii%20style%20fluffy%20white%20background&image_size=square',
    'https://neeko-copilot.bytedance.net/api/text2image?prompt=cute%20cartoon%20rabbit%20sitting%20kawaii%20style%20fluffy%20white%20background&image_size=square',
    'https://neeko-copilot.bytedance.net/api/text2image?prompt=cute%20cartoon%20hamster%20sitting%20kawaii%20style%20fluffy%20white%20background&image_size=square',
    'https://neeko-copilot.bytedance.net/api/text2image?prompt=cute%20cartoon%20turtle%20kawaii%20style%20white%20background&image_size=square',
    'https://neeko-copilot.bytedance.net/api/text2image?prompt=cute%20cartoon%20fox%20sitting%20kawaii%20style%20fluffy%20white%20background&image_size=square',
    'https://neeko-copilot.bytedance.net/api/text2image?prompt=cute%20cartoon%20panda%20sitting%20kawaii%20style%20fluffy%20white%20background&image_size=square',
    'https://neeko-copilot.bytedance.net/api/text2image?prompt=cute%20cartoon%20penguin%20kawaii%20style%20white%20background&image_size=square',
    'https://neeko-copilot.bytedance.net/api/text2image?prompt=cute%20cartoon%20dolphin%20kawaii%20style%20white%20background&image_size=square',
    'https://neeko-copilot.bytedance.net/api/text2image?prompt=cute%20cartoon%20koala%20sitting%20kawaii%20style%20fluffy%20white%20background&image_size=square',
    'https://neeko-copilot.bytedance.net/api/text2image?prompt=cute%20cartoon%20llama%20sitting%20kawaii%20style%20fluffy%20white%20background&image_size=square',
    'https://neeko-copilot.bytedance.net/api/text2image?prompt=cute%20cartoon%20frog%20kawaii%20style%20white%20background&image_size=square'
];
let selectedPetIndex = 0;

function selectPet(index) {
    selectedPetIndex = index;
    document.querySelector('.current-pet').src = petImages[index];
    document.querySelector('.pet-name-create').textContent = petNames[index];
    
    document.querySelectorAll('.option-item').forEach((item, i) => {
        item.classList.toggle('selected', i === index);
    });
}

function confirmCreatePet() {
    gameData.pet.type = petTypes[selectedPetIndex];
    gameData.pet.name = petNames[selectedPetIndex];
    saveGameData();
    showPage('game');
}

function resetPet() {
    selectedPetIndex = 0;
    document.querySelector('.current-pet').textContent = petTypes[0];
    document.querySelector('.pet-name-create').textContent = petNames[0];
    
    document.querySelectorAll('.option-item').forEach((item, i) => {
        item.classList.toggle('selected', i === 0);
    });
}

// 关卡1：日常互动
function updateStatsDisplay() {
    document.querySelector('.stat-fill.love').style.width = gameData.stats.love + '%';
    document.querySelector('.stat-fill.mood').style.width = gameData.stats.mood + '%';
    document.querySelector('.game-pet-emoji').textContent = gameData.pet.type;
    document.querySelector('.game-pet-name').textContent = gameData.pet.name;
}

function showActionBubble(message) {
    const bubble = document.querySelector('.pet-action-bubble');
    bubble.textContent = message;
    bubble.classList.add('show');
    setTimeout(() => {
        bubble.classList.remove('show');
    }, 2000);
}

function petAction(actionType) {
    const actions = {
        feed: { emoji: '🍖', message: '好吃！谢谢你~', love: 5, mood: 10 },
        bath: { emoji: '🛁', message: '好舒服呀~', love: 5, mood: 5 },
        clean: { emoji: '💩', message: '干净啦~', love: 3, mood: 8 },
        play: { emoji: '🎾', message: '好好玩！', love: 8, mood: 15 },
        sleep: { emoji: '😴', message: 'zzZ...', love: 0, mood: 20 },
        draw: { emoji: '🎨', message: '我画得好看吗？', love: 3, mood: 10 },
        snack: { emoji: '🍪', message: '小零食真好吃~', love: 5, mood: 12 },
        music: { emoji: '🎵', message: '好听的音乐~', love: 3, mood: 10 }
    };
    
    const action = actions[actionType];
    if (action) {
        updateStat('love', action.love);
        updateStat('mood', action.mood);
        showActionBubble(action.message);
        
        // 更新任务进度
        if (actionType === 'feed') {
            updateTaskProgress(2);
        }
    }
}

function updateStat(stat, value) {
    gameData.stats[stat] = Math.min(100, Math.max(0, gameData.stats[stat] + value));
    updateStatsDisplay();
    saveGameData();
}

function petPet() {
    const message = warmMessages[Math.floor(Math.random() * warmMessages.length)];
    showActionBubble(message);
    updateStat('love', 3);
    updateStat('mood', 5);
    
    // 更新任务进度
    updateTaskProgress(1);
}

// 自动行为
function initAutoActions() {
    setInterval(() => {
        // 随机触发自动行为
        if (Math.random() < 0.3) {
            const actions = ['sleep', 'draw', 'snack', 'music'];
            const randomAction = actions[Math.floor(Math.random() * actions.length)];
            petAction(randomAction);
        }
    }, 10000);
}

// 更新任务进度
function updateTaskProgress(taskId) {
    const task = gameData.tasks.find(t => t.id === taskId);
    if (task && !task.completed) {
        task.progress++;
        if (task.progress >= task.total) {
            task.completed = true;
            // 领取奖励
            if (task.reward.bailey) {
                gameData.bailey += task.reward.bailey;
            }
            showRewardModal(task.name, task.reward.bailey);
        }
        updateTasksDisplay();
        saveGameData();
    }
}

function updateTasksDisplay() {
    const taskList = document.querySelector('.task-list');
    if (!taskList) return;
    
    taskList.innerHTML = gameData.tasks.map(task => `
        <div class="task-item ${task.completed ? 'completed' : ''}">
            <span class="task-icon">${task.completed ? '✅' : '📋'}</span>
            <div class="task-info">
                <div class="task-name">${task.name}</div>
                <div class="task-progress">
                    <div class="task-progress-fill" style="width: ${(task.progress / task.total) * 100}%"></div>
                </div>
            </div>
            <div class="task-reward">${task.completed ? '已完成' : `🐚 ${task.reward.bailey}`}</div>
        </div>
    `).join('');
}

// 奖励弹窗
function showRewardModal(taskName, bailey) {
    const modal = document.querySelector('.modal-overlay');
    document.querySelector('.modal-title').textContent = '🎉 任务完成！';
    document.querySelector('.modal-text').textContent = `完成「${taskName}」获得 ${bailey} 贝壳！`;
    document.querySelector('.modal-icon').textContent = '🐚';
    modal.classList.add('show');
}

function closeModal() {
    document.querySelector('.modal-overlay').classList.remove('show');
}

// 导航
function navigateTo(page) {
    showPage(page);
    if (page === 'tasks') {
        updateTasksDisplay();
    } else if (page === 'backpack') {
        updateBackpackDisplay();
    } else if (page === 'cook') {
        updateCookDisplay();
    }
}

function updateBackpackDisplay() {
    document.querySelector('.backpack-bailey').textContent = gameData.bailey;
    document.querySelector('.backpack-stats .stat-box:nth-child(2) span:last-child').textContent = gameData.stats.love;
    document.querySelector('.backpack-stats .stat-box:nth-child(3) span:last-child').textContent = gameData.stats.mood;
}

function updateCookDisplay() {
    document.querySelector('.cook-bailey').textContent = '🐚 ' + gameData.bailey;
}

// 消消乐游戏
const matchEmojis = ['🍎', '🍊', '🍋', '🍇', '🍓', '🍒', '🥝'];
let matchGrid = [];
let matchScore = 0;
let selectedCell = null;
let isProcessing = false;

function initMatchGame() {
    matchScore = 0;
    selectedCell = null;
    isProcessing = false;
    updateMatchScore();
    createMatchGrid();
}

function createMatchGrid() {
    matchGrid = [];
    const grid = document.querySelector('.match-grid');
    grid.innerHTML = '';
    
    for (let row = 0; row < 5; row++) {
        matchGrid[row] = [];
        for (let col = 0; col < 5; col++) {
            let emoji = matchEmojis[Math.floor(Math.random() * matchEmojis.length)];
            // 确保初始网格不会有匹配
            while (hasInitialMatch(row, col, emoji)) {
                emoji = matchEmojis[Math.floor(Math.random() * matchEmojis.length)];
            }
            matchGrid[row][col] = emoji;
            
            const cell = document.createElement('div');
            cell.className = 'match-cell';
            cell.textContent = emoji;
            cell.dataset.row = row;
            cell.dataset.col = col;
            cell.onclick = () => selectMatchCell(row, col);
            grid.appendChild(cell);
        }
    }
}

function hasInitialMatch(row, col, emoji) {
    // 检查水平方向
    if (col >= 2 && matchGrid[row][col-1] === emoji && matchGrid[row][col-2] === emoji) {
        return true;
    }
    // 检查垂直方向
    if (row >= 2 && matchGrid[row-1][col] === emoji && matchGrid[row-2][col] === emoji) {
        return true;
    }
    return false;
}

function selectMatchCell(row, col) {
    if (isProcessing) return;
    
    if (!selectedCell) {
        selectedCell = { row, col };
        document.querySelector(`.match-cell[data-row="${row}"][data-col="${col}"]`).classList.add('selected');
    } else if (selectedCell.row === row && selectedCell.col === col) {
        // 点击同一个单元格，取消选择
        document.querySelector(`.match-cell[data-row="${row}"][data-col="${col}"]`).classList.remove('selected');
        selectedCell = null;
    } else {
        // 检查是否相邻
        const isAdjacent = 
            (Math.abs(row - selectedCell.row) === 1 && col === selectedCell.col) ||
            (Math.abs(col - selectedCell.col) === 1 && row === selectedCell.row);
        
        if (isAdjacent) {
            isProcessing = true;
            swapAndCheck(selectedCell.row, selectedCell.col, row, col);
        } else {
            // 点击不相邻的单元格，选择新的单元格
            document.querySelector(`.match-cell[data-row="${selectedCell.row}"][data-col="${selectedCell.col}"]`).classList.remove('selected');
            selectedCell = { row, col };
            document.querySelector(`.match-cell[data-row="${row}"][data-col="${col}"]`).classList.add('selected');
        }
    }
}

function swapAndCheck(r1, c1, r2, c2) {
    // 先交换
    swapCells(r1, c1, r2, c2);
    
    setTimeout(() => {
        // 检查是否有匹配
        const hasMatch = checkForMatchesSimple();
        
        if (hasMatch) {
            // 有匹配，开始处理消除
            processMatchSequence();
        } else {
            // 没有匹配，交换回来
            swapCells(r1, c1, r2, c2);
            isProcessing = false;
        }
        
        // 移除选中状态
        document.querySelector(`.match-cell[data-row="${r1}"][data-col="${c1}"]`).classList.remove('selected');
        selectedCell = null;
    }, 200);
}

function swapCells(r1, c1, r2, c2) {
    const temp = matchGrid[r1][c1];
    matchGrid[r1][c1] = matchGrid[r2][c2];
    matchGrid[r2][c2] = temp;
    updateMatchDisplay();
}

function updateMatchDisplay() {
    const cells = document.querySelectorAll('.match-cell');
    cells.forEach(cell => {
        const row = parseInt(cell.dataset.row);
        const col = parseInt(cell.dataset.col);
        cell.textContent = matchGrid[row][col];
    });
}

function checkForMatchesSimple() {
    // 检查横向匹配
    for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 3; col++) {
            if (matchGrid[row][col] && 
                matchGrid[row][col] === matchGrid[row][col+1] && 
                matchGrid[row][col] === matchGrid[row][col+2]) {
                return true;
            }
        }
    }
    // 检查纵向匹配
    for (let col = 0; col < 5; col++) {
        for (let row = 0; row < 3; row++) {
            if (matchGrid[row][col] && 
                matchGrid[row][col] === matchGrid[row+1][col] && 
                matchGrid[row][col] === matchGrid[row+2][col]) {
                return true;
            }
        }
    }
    return false;
}

function processMatchSequence() {
    const matches = findAllMatches();
    
    if (matches.length === 0) {
        isProcessing = false;
        return;
    }
    
    processMatches(matches);
}

function findAllMatches() {
    const matches = [];
    const matchedPositions = new Set();
    
    // 检查横向匹配
    for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
            if (col <= 2 && matchGrid[row][col] && 
                matchGrid[row][col] === matchGrid[row][col+1] && 
                matchGrid[row][col] === matchGrid[row][col+2]) {
                // 找到匹配，确定长度
                let length = 3;
                while (col + length < 5 && matchGrid[row][col] === matchGrid[row][col+length]) {
                    length++;
                }
                for (let i = 0; i < length; i++) {
                    matchedPositions.add(`${row}-${col+i}`);
                }
            }
        }
    }
    
    // 检查纵向匹配
    for (let col = 0; col < 5; col++) {
        for (let row = 0; row < 5; row++) {
            if (row <= 2 && matchGrid[row][col] && 
                matchGrid[row][col] === matchGrid[row+1][col] && 
                matchGrid[row][col] === matchGrid[row+2][col]) {
                let length = 3;
                while (row + length < 5 && matchGrid[row][col] === matchGrid[row+length][col]) {
                    length++;
                }
                for (let i = 0; i < length; i++) {
                    matchedPositions.add(`${row+i}-${col}`);
                }
            }
        }
    }
    
    // 转换为数组
    return Array.from(matchedPositions).map(pos => {
        const [row, col] = pos.split('-').map(Number);
        return { row, col };
    });
}

function processMatches(matches) {
    // 计算得分（每个匹配的方块10分）
    const points = matches.length * 10;
    matchScore += points;
    updateMatchScore();
    
    // 动画效果
    matches.forEach(match => {
        const cell = document.querySelector(`.match-cell[data-row="${match.row}"][data-col="${match.col}"]`);
        cell.classList.add('matching');
    });
    
    // 移除匹配的单元格
    setTimeout(() => {
        matches.forEach(match => {
            matchGrid[match.row][match.col] = null;
            const cell = document.querySelector(`.match-cell[data-row="${match.row}"][data-col="${match.col}"]`);
            cell.classList.remove('matching');
            cell.textContent = '';
        });
        
        // 下落
        dropCells();
    }, 300);
}

function dropCells() {
    let hasDropped = false;
    
    for (let col = 0; col < 5; col++) {
        let emptyRow = 4;
        for (let row = 4; row >= 0; row--) {
            if (matchGrid[row][col] !== null) {
                if (row !== emptyRow) {
                    matchGrid[emptyRow][col] = matchGrid[row][col];
                    matchGrid[row][col] = null;
                    hasDropped = true;
                }
                emptyRow--;
            }
        }
        
        // 填充新方块
        for (let row = emptyRow; row >= 0; row--) {
            matchGrid[row][col] = matchEmojis[Math.floor(Math.random() * matchEmojis.length)];
            hasDropped = true;
        }
    }
    
    if (hasDropped) {
        updateMatchDisplay();
        setTimeout(() => {
            // 继续检查是否有新的匹配（连锁反应）
            processMatchSequence();
        }, 300);
    } else {
        // 检查是否有可移动的方块，否则重新生成
        if (!hasValidMoves()) {
            initMatchGame();
        }
    }
}

function hasValidMoves() {
    for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
            // 检查向右交换
            if (col < 4) {
                swapCells(row, col, row, col + 1);
                if (checkForMatchesSimple()) {
                    swapCells(row, col, row, col + 1);
                    return true;
                }
                swapCells(row, col, row, col + 1);
            }
            // 检查向下交换
            if (row < 4) {
                swapCells(row, col, row + 1, col);
                if (checkForMatchesSimple()) {
                    swapCells(row, col, row + 1, col);
                    return true;
                }
                swapCells(row, col, row + 1, col);
            }
        }
    }
    return false;
}

function updateMatchScore() {
    document.querySelector('.match-score').textContent = `得分: ${matchScore}`;
}

function endMatchGame() {
    updateTaskProgress(3);
    updateStat('mood', 10);
    showRewardModal('消消乐游戏', Math.floor(matchScore / 10));
    showPage('game');
}

// 钢琴块游戏
let pianoScore = 0;
let pianoLives = 3;
let pianoBlocks = [];
let pianoInterval = null;

function initPianoGame() {
    pianoScore = 0;
    pianoLives = 3;
    pianoBlocks = [];
    updatePianoScore();
    updatePianoLives();
    
    // 清除旧方块
    document.querySelectorAll('.piano-block').forEach(block => block.remove());
    
    // 开始生成方块
    pianoInterval = setInterval(() => {
        spawnPianoBlock();
    }, 800);
}

function spawnPianoBlock() {
    const column = Math.floor(Math.random() * 4);
    const block = document.createElement('div');
    block.className = 'piano-block';
    block.style.left = `${column * 25}%`;
    block.dataset.column = column;
    document.querySelector('.piano-track').appendChild(block);
    
    pianoBlocks.push({
        element: block,
        column: column,
        y: 0
    });
    
    // 方块到底部
    setTimeout(() => {
        pianoLives--;
        updatePianoLives();
        block.remove();
        
        if (pianoLives <= 0) {
            endPianoGame();
        }
    }, 2000);
}

function hitPianoKey(column) {
    const key = document.querySelector(`.piano-key[data-column="${column}"]`);
    key.classList.add('active');
    setTimeout(() => key.classList.remove('active'), 100);
    
    // 检查是否击中方块
    const track = document.querySelector('.piano-track');
    const blocks = track.querySelectorAll('.piano-block');
    
    blocks.forEach(block => {
        const blockCol = parseInt(block.dataset.column);
        if (blockCol === column) {
            const rect = block.getBoundingClientRect();
            const trackRect = track.getBoundingClientRect();
            const targetPosition = trackRect.height - 50;
            
            // 检查是否在目标区域
            if (rect.top >= targetPosition - 30 && rect.top <= targetPosition + 30) {
                pianoScore += 10;
                updatePianoScore();
                block.remove();
            }
        }
    });
}

function updatePianoScore() {
    document.querySelector('.piano-score').textContent = `得分: ${pianoScore}`;
}

function updatePianoLives() {
    const lives = document.querySelector('.piano-lives');
    lives.innerHTML = '❤️'.repeat(pianoLives) + '🖤'.repeat(3 - pianoLives);
}

function endPianoGame() {
    clearInterval(pianoInterval);
    document.querySelectorAll('.piano-block').forEach(block => block.remove());
    
    updateTaskProgress(4);
    updateStat('mood', 15);
    showRewardModal('钢琴块游戏', Math.floor(pianoScore / 10));
    showPage('game');
}

// 做饭系统
const ingredients = ['🍖', '🍎', '🥛', '🍰', '🌽', '🥚', '🥦', '🍤'];
const recipes = {
    '🍖🥛': { result: '🍝', name: '奶油意面', bailey: 25 },
    '🍎🍰': { result: '🍎派', name: '苹果派', bailey: 30 },
    '🥚🍤': { result: '🍳', name: '虾仁炒蛋', bailey: 35 },
    '🌽🥛': { result: '🌽汤', name: '玉米浓汤', bailey: 20 },
    '🥦🍖': { result: '🥗', name: '蔬菜沙拉', bailey: 25 },
    '🥚🥛': { result: '🥞', name: '松饼', bailey: 22 },
    '🍤🌽': { result: '🍤饭', name: '虾仁炒饭', bailey: 32 },
    '🍰🥛': { result: '🍰奶', name: '奶油蛋糕', bailey: 38 }
};

let selectedIngredients = [];

function selectIngredient(emoji) {
    const index = selectedIngredients.indexOf(emoji);
    if (index > -1) {
        selectedIngredients.splice(index, 1);
    } else if (selectedIngredients.length < 2) {
        selectedIngredients.push(emoji);
    }
    
    updateCookPot();
    
    // 更新选中状态
    document.querySelectorAll('.ingredient-item').forEach(item => {
        item.classList.toggle('selected', selectedIngredients.includes(item.querySelector('span').textContent));
    });
}

function updateCookPot() {
    const potContent = document.querySelector('.pot-content');
    potContent.textContent = selectedIngredients.join('');
}

function cook() {
    if (selectedIngredients.length !== 2) {
        showActionBubble('请选择两种食材！');
        return;
    }
    
    const key = selectedIngredients.sort().join('');
    const recipe = recipes[key];
    
    if (recipe) {
        gameData.bailey += recipe.bailey;
        updateBackpackDisplay();
        updateTaskProgress(5);
        
        document.querySelector('.cook-result').innerHTML = `
            <span>${recipe.result}</span>
            <p>${recipe.name}！获得 ${recipe.bailey} 贝壳</p>
        `;
    } else {
        document.querySelector('.cook-result').innerHTML = `
            <span>❌</span>
            <p>这个组合不太对哦~</p>
        `;
    }
    
    setTimeout(() => {
        clearCook();
    }, 2000);
}

function clearCook() {
    selectedIngredients = [];
    updateCookPot();
    document.querySelector('.cook-result').innerHTML = '';
    
    document.querySelectorAll('.ingredient-item').forEach(item => {
        item.classList.remove('selected');
    });
}

// 换装系统
const dressCategories = {
    hat: ['🎩', '👑', '🎀', '🕶️'],
    face: ['😺', '😸', '😻', '🙀'],
    clothes: ['👔', '👗', '🧥', '🌈']
};

let currentCategory = 'hat';

function selectDressCategory(category) {
    currentCategory = category;
    updateDressItems();
    
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === category);
    });
}

function updateDressItems() {
    const items = document.querySelector('.dress-items');
    items.innerHTML = dressCategories[currentCategory].map(item => `
        <div class="dress-item" onclick="selectDressItem('${item}')">
            <span>${item}</span>
            <p>${getItemName(item)}</p>
        </div>
    `).join('');
}

function getItemName(emoji) {
    const names = {
        '🎩': '礼帽', '👑': '皇冠', '🎀': '蝴蝶结', '🕶️': '墨镜',
        '😺': '严肃脸', '😸': '开心脸', '😻': '花痴脸', '🙀': '惊讶脸',
        '👔': '西装', '👗': '连衣裙', '🧥': '外套', '🌈': '彩虹衣'
    };
    return names[emoji] || emoji;
}

function selectDressItem(item) {
    gameData.pet.accessories[currentCategory] = item;
    updateDressPet();
}

function updateDressPet() {
    document.querySelector('.dress-pet-emoji').textContent = gameData.pet.type;
    document.querySelector('.dress-accessory').textContent = gameData.pet.accessories.hat;
    saveGameData();
}

function clearAccessory() {
    gameData.pet.accessories[currentCategory] = '';
    updateDressPet();
}

// 键盘事件（钢琴块）
document.addEventListener('keydown', (e) => {
    const keyMap = { 'a': 0, 's': 1, 'd': 2, 'f': 3 };
    if (keyMap[e.key] !== undefined && pages.piano.classList.contains('active')) {
        hitPianoKey(keyMap[e.key]);
    }
});

// 初始化
window.onload = init;