/* Amigo Games - browser game engine */
(function () {
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const rand=(a,b)=>a+Math.random()*((b-a)||1);
  const hit=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;

  class GameEngine {
    constructor(canvas,onScore,onEnd) {
      this.canvas=canvas;this.ctx=canvas.getContext('2d');this.onScore=onScore;this.onEnd=onEnd;
      this.keys={};this.running=false;this.paused=false;this.score=0;this.id='';this.last=0;this.raf=0;
      this.loop=this.loop.bind(this);
      window.addEventListener('keydown',e=>{
        this.keys[e.key]=true;
        if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' ','w','a','s','d'].includes(e.key))e.preventDefault();
      });
      window.addEventListener('keyup',e=>this.keys[e.key]=false);
      canvas.addEventListener('pointerdown',e=>this.pointer(e));
    }
    load(id){this.id=id;this.score=0;this.running=false;this.paused=false;this.init();this.draw();}
    init(){
      const W=this.canvas.width,H=this.canvas.height;
      this.state={};
      if(this.id==='pacman'){
        const map=['111111111111111','100000100000001','101110101011101','100010100010001','111010111010111','100010000010001','101110101011101','100000100000001','111111111111111'];
        this.state={map,p:{x:1,y:1,dir:'right'},dots:[],timer:0};
        map.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='0')this.state.dots.push({x,y})}));
      }else if(this.id==='snake'){
        this.state={snake:[{x:10,y:8}],dir:{x:1,y:0},food:{x:18,y:8},timer:0};
      }else if(this.id==='invaders'){
        this.state={p:{x:450,y:490,w:52,h:22},bullets:[],aliens:[],timer:0};
        for(let y=0;y<4;y++)for(let x=0;x<8;x++)this.state.aliens.push({x:130+x*90,y:70+y*55,w:45,h:28,alive:true});
      }else if(this.id==='tetris'){
        this.state={board:Array.from({length:20},()=>Array(10).fill(0)),piece:null,timer:0};
        this.newPiece();
      }else if(this.id==='racing'){
        this.state={p:{x:410,y:420,w:74,h:130},cars:[{x:220,y:-170,w:74,h:130},{x:590,y:-400,w:74,h:130}],speed:8,timer:0};
      }else if(this.id==='football'){
        this.state={p:{x:430,y:420,w:70,h:70},ball:{x:480,y:330,r:22,vx:0,vy:0},score:0};
      }else if(this.id==='flappy'){
        this.state={bird:{x:210,y:250,v:0,r:18},pipes:[],timer:0};
      }else if(this.id==='breakout'){
        this.state={p:{x:410,y:500,w:140,h:18},ball:{x:480,y:470,r:10,vx:5,vy:-5},bricks:[]};
        for(let y=0;y<5;y++)for(let x=0;x<10;x++)this.state.bricks.push({x:65+x*91,y:55+y*45,w:78,h:32,alive:true});
      }else if(this.id==='memory'){
        const vals=[1,2,3,4,5,6,7,8,1,2,3,4,5,6,7,8];vals.sort(()=>Math.random()-.5);
        this.state={cards:vals.map((v,i)=>({v,x:130+(i%4)*175,y:65+Math.floor(i/4)*110,w:145,h:92,open:false,done:false})),open:[],moves:0};
      }else if(this.id==='platform'){
        this.state={p:{x:40,y:430,w:35,h:45,vx:0,vy:0,on:false},plats:[{x:0,y:500,w:960,h:40},{x:170,y:390,w:150,h:25},{x:390,y:300,w:150,h:25},{x:620,y:210,w:140,h:25},{x:790,y:350,w:170,h:25}],coins:[{x:230,y:350,r:12},{x:450,y:260,r:12},{x:680,y:170,r:12}],camera:0};
      }else if(this.id==='space3d'){
        this.state={ship:{x:480,y:440},stars:Array.from({length:90},()=>({x:rand(0,960),y:rand(0,540),z:rand(.2,1)})),rocks:[],timer:0,shots:[]};
      }else if(this.id==='adventure'){
        this.state={p:{x:480,y:270,w:30,h:30},treasures:[{x:100,y:100},{x:850,y:100},{x:120,y:440},{x:840,y:450}],enemies:[{x:300,y:200,vx:1},{x:660,y:390,vx:-1}],health:3};
      }
    }
    start(){if(!this.running){this.running=true;this.paused=false;this.last=performance.now();this.raf=requestAnimationFrame(this.loop)}}
    pause(){this.paused=!this.paused}
    restart(){cancelAnimationFrame(this.raf);this.init();this.score=0;this.running=true;this.paused=false;this.last=performance.now();this.raf=requestAnimationFrame(this.loop);this.onScore(0)}
    loop(now){if(!this.running)return;const dt=Math.min((now-this.last)/16.67,2);this.last=now;if(!this.paused)this.update(dt);this.draw();this.raf=requestAnimationFrame(this.loop)}
    add(n){this.score+=n;this.onScore(this.score)}
    end(){this.running=false;this.onEnd(this.score)}
    pointer(e){if(!this.running)return;const r=this.canvas.getBoundingClientRect(),x=(e.clientX-r.left)*960/r.width,y=(e.clientY-r.top)*540/r.height;
      if(this.id==='memory'){const c=this.state.cards.find(c=>x>c.x&&x<c.x+c.w&&y>c.y&&y<c.y+c.h);if(c)this.memoryClick(c)}
      if(this.id==='racing')this.state.p.x=x<480?220:590;
      if(this.id==='football'){this.state.ball.vx=(x-this.state.ball.x)/12;this.state.ball.vy=(y-this.state.ball.y)/12}
      if(this.id==='flappy')this.state.bird.v=-8;
      if(this.id==='breakout')this.state.p.x=clamp(x-70,0,820);
      if(this.id==='platform')this.state.p.vy=-11;
      if(this.id==='space3d')this.state.shots.push({x:this.state.ship.x,y:420});
      if(this.id==='adventure'){this.state.p.x=clamp(x,0,930);this.state.p.y=clamp(y,0,510)}
    }
    update(dt){
      const s=this.state,k=this.keys;
      if(this.id==='pacman'){
        s.timer+=dt;if(s.timer<5)return;s.timer=0;let d={right:[1,0],left:[-1,0],up:[0,-1],down:[0,1]}[s.p.dir];
        if(k.ArrowRight)s.p.dir='right';if(k.ArrowLeft)s.p.dir='left';if(k.ArrowUp)s.p.dir='up';if(k.ArrowDown)s.p.dir='down';
        d={right:[1,0],left:[-1,0],up:[0,-1],down:[0,1]}[s.p.dir];let nx=s.p.x+d[0],ny=s.p.y+d[1];
        if(s.map[ny]&&s.map[ny][nx]==='0'){s.p.x=nx;s.p.y=ny}
        const before=s.dots.length;s.dots=s.dots.filter(q=>!(q.x===s.p.x&&q.y===s.p.y));if(s.dots.length===0)this.end();else if(s.dots.length<before)this.add(10);
      }else if(this.id==='snake'){
        s.timer+=dt;if(s.timer<8)return;s.timer=0;
        if(k.ArrowRight&&s.dir.x!==-1)s.dir={x:1,y:0};if(k.ArrowLeft&&s.dir.x!==1)s.dir={x:-1,y:0};if(k.ArrowUp&&s.dir.y!==1)s.dir={x:0,y:-1};if(k.ArrowDown&&s.dir.y!==-1)s.dir={x:0,y:1};
        let h={x:s.snake[0].x+s.dir.x,y:s.snake[0].y+s.dir.y};if(h.x<0||h.y<0||h.x>30||h.y>17||s.snake.some(q=>q.x===h.x&&q.y===h.y)){this.end();return}
        s.snake.unshift(h);if(h.x===s.food.x&&h.y===s.food.y){this.add(25);do{s.food={x:Math.floor(rand(1,29)),y:Math.floor(rand(1,16))}}while(s.snake.some(q=>q.x===s.food.x&&q.y===s.food.y))}else s.snake.pop();
      }else if(this.id==='invaders'){
        if(k.ArrowLeft)s.p.x-=7*dt;if(k.ArrowRight)s.p.x+=7*dt;s.p.x=clamp(s.p.x,0,908);
        s.timer+=dt;if((k[' ']||k.Space)&&s.timer>15){s.bullets.push({x:s.p.x+24,y:475,v:-12});s.timer=0}
        s.bullets.forEach(b=>b.y+=b.v);s.bullets=s.bullets.filter(b=>b.y>0);
        s.aliens.forEach(a=>{
          if(a.alive)s.bullets.forEach(b=>{
            if(hit({x:b.x,y:b.y,w:5,h:15},a)){a.alive=false;b.y=-20;this.add(50)}
          });
        });
        if(s.aliens.every(a=>!a.alive))this.end();
      }else if(this.id==='tetris'){
        s.timer+=dt;if(s.timer>20){this.drop();s.timer=0}
        if(k.ArrowLeft&&!k._l){s.piece.x--;k._l=true}if(!k.ArrowLeft)k._l=false;if(k.ArrowRight&&!k._r){s.piece.x++;k._r=true}if(!k.ArrowRight)k._r=false;
        if(k.ArrowUp&&!k._u){this.rotate();k._u=true}if(!k.ArrowUp)k._u=false;
        if(k.ArrowDown)this.drop();
      }else if(this.id==='racing'){
        if(k.ArrowLeft)s.p.x-=8*dt;if(k.ArrowRight)s.p.x+=8*dt;s.p.x=clamp(s.p.x,180,700);
        s.timer+=dt;s.cars.forEach(c=>{c.y+=s.speed*dt;if(c.y>540){c.y=-rand(150,500);c.x=[220,410,590][Math.floor(rand(0,3))];this.add(10)}if(hit(s.p,c)){this.end()}});
      }else if(this.id==='football'){
        if(k.ArrowLeft)s.p.x-=7*dt;if(k.ArrowRight)s.p.x+=7*dt;if(k.ArrowUp)s.p.y-=7*dt;if(k.ArrowDown)s.p.y+=7*dt;
        s.p.x=clamp(s.p.x,0,890);s.p.y=clamp(s.p.y,0,470);
        s.ball.vx*=.985;s.ball.vy*=.985;s.ball.x+=s.ball.vx*dt;s.ball.y+=s.ball.vy*dt;
        if(hit(s.p,{x:s.ball.x-22,y:s.ball.y-22,w:44,h:44}))s.ball.vx=(s.ball.x-s.p.x)/4;
        if(s.ball.x<0||s.ball.x>960)s.ball.vx*=-.9;if(s.ball.y<0)s.ball.vy*=-.9;
        if(s.ball.y<80&&s.ball.x>380&&s.ball.x<580){this.add(100);s.ball={x:480,y:330,r:22,vx:0,vy:0}}
      }else if(this.id==='flappy'){
        s.bird.v+=.45*dt;s.bird.y+=s.bird.v*dt;s.timer+=dt;
        if(s.timer>90){s.pipes.push({x:960,gap:rand(150,340)});s.timer=0}
        s.pipes.forEach(p=>p.x-=4*dt);s.pipes=s.pipes.filter(p=>p.x>-100);
        s.pipes.forEach(p=>{if(p.x<250&&p.x+90>190&&(s.bird.y<p.gap-85||s.bird.y>p.gap+85)){this.end()}if(p.x===210){this.add(25)}});if(s.bird.y>540||s.bird.y<0)this.end();
      }else if(this.id==='breakout'){
        if(k.ArrowLeft)s.p.x-=8*dt;if(k.ArrowRight)s.p.x+=8*dt;s.p.x=clamp(s.p.x,0,820);
        s.ball.x+=s.ball.vx*dt;s.ball.y+=s.ball.vy*dt;if(s.ball.x<10||s.ball.x>950)s.ball.vx*=-1;if(s.ball.y<10)s.ball.vy*=-1;
        if(s.ball.y>540)this.end();if(hit(s.p,{x:s.ball.x-10,y:s.ball.y-10,w:20,h:20}))s.ball.vy=-Math.abs(s.ball.vy);
        s.bricks.forEach(b=>{if(b.alive&&hit(b,{x:s.ball.x-10,y:s.ball.y-10,w:20,h:20})){b.alive=false;s.ball.vy*=-1;this.add(20)}});if(s.bricks.every(b=>!b.alive))this.end();
      }else if(this.id==='platform'){
        if(k.ArrowLeft)s.p.vx=-5;if(k.ArrowRight)s.p.vx=5;if(!k.ArrowLeft&&!k.ArrowRight)s.p.vx*=.85;
        if(k.ArrowUp&&!k._jump){s.p.vy=-11;k._jump=true}if(!k.ArrowUp)k._jump=false;
        s.p.vy+=.55*dt;s.p.x+=s.p.vx*dt;s.p.y+=s.p.vy*dt;s.p.on=false;
        s.plats.forEach(p=>{if(s.p.vy>=0&&s.p.x+s.p.w>p.x&&s.p.x<p.x+p.w&&s.p.y+s.p.h>=p.y&&s.p.y+s.p.h<=p.y+20){s.p.y=p.y-s.p.h;s.p.vy=0;s.p.on=true}});
        s.p.x=clamp(s.p.x,0,925);if(s.p.y>560)this.end();
        s.coins=s.coins.filter(c=>{if(Math.hypot(s.p.x-c.x,s.p.y-c.y)<45){this.add(50);return false}return true});if(!s.coins.length)this.end();
      }else if(this.id==='space3d'){
        if(k.ArrowLeft)s.ship.x-=7*dt;if(k.ArrowRight)s.ship.x+=7*dt;s.ship.x=clamp(s.ship.x,80,880);
        if(k[' ']&&!k._fire){s.shots.push({x:s.ship.x,y:420});k._fire=true}if(k[' ']!==true)k._fire=false;
        s.timer+=dt;if(s.timer>50){s.rocks.push({x:rand(100,860),y:-60,z:1,size:rand(25,55)});s.timer=0}
        s.rocks.forEach(r=>{r.y+=6*dt;r.x+=(480-r.x)*.002*dt});
        s.shots.forEach(b=>b.y-=12*dt);s.shots=s.shots.filter(b=>b.y>0);
        s.rocks.forEach(r=>{if(r.y>500)this.end();s.shots.forEach(b=>{if(Math.hypot(b.x-r.x,b.y-r.y)<r.size){r.y=700;this.add(50)}})});
      }else if(this.id==='adventure'){
        let dx=0,dy=0;if(k.ArrowLeft||k.a)dx=-4;if(k.ArrowRight||k.d)dx=4;if(k.ArrowUp||k.w)dy=-4;if(k.ArrowDown||k.s)dy=4;s.p.x=clamp(s.p.x+dx*dt,0,930);s.p.y=clamp(s.p.y+dy*dt,0,510);
        s.treasures=s.treasures.filter(t=>{if(Math.hypot(s.p.x-t.x,s.p.y-t.y)<35){this.add(100);return false}return true});
        s.enemies.forEach(e=>{e.x+=e.vx*dt;if(e.x<100||e.x>860)e.vx*=-1;if(Math.hypot(s.p.x-e.x,s.p.y-e.y)<35){s.health--;s.p.x=480;s.p.y=270;if(s.health<=0)this.end()}});
        if(!s.treasures.length)this.end();
      }
    }
    newPiece(){const types=[[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[1,0],[1,0],[1,1]],[[0,1],[0,1],[1,1]]];this.state.piece={shape:types[Math.floor(rand(0,types.length))],x:4,y:0}}
    drop(){const s=this.state,p=s.piece;p.y++;if(this.collide()){p.y--;this.merge();this.clearLines();this.newPiece();if(this.collide())this.end()}}
    collide(){const s=this.state,p=s.piece;return p.shape.some((r,y)=>r.some((v,x)=>v&&(p.x+x<0||p.x+x>=10||p.y+y>=20||(p.y+y>=0&&s.board[p.y+y][p.x+x]))))}
    merge(){const s=this.state,p=s.piece;p.shape.forEach((r,y)=>r.forEach((v,x)=>{if(v&&p.y+y>=0)s.board[p.y+y][p.x+x]=1}))}
    clearLines(){const s=this.state;let n=0;s.board=s.board.filter(r=>{if(r.every(Boolean)){n++;return false}return true});while(s.board.length<20)s.board.unshift(Array(10).fill(0));if(n)this.add(n*100)}
    rotate(){const p=this.state.piece;p.shape=p.shape[0].map((_,i)=>p.shape.map(r=>r[i]).reverse());if(this.collide())p.shape=p.shape[0].map((_,i)=>p.shape.map(r=>r[i]).reverse())}
    memoryClick(c){const s=this.state;if(c.open||c.done||s.open.length>=2)return;c.open=true;s.open.push(c);if(s.open.length===2){s.moves++;if(s.open[0].v===s.open[1].v){s.open.forEach(q=>q.done=true);this.add(40);s.open=[];if(s.cards.every(q=>q.done))this.end()}else setTimeout(()=>{s.open.forEach(q=>q.open=false);s.open=[]},650)}}
    draw(){
      const c=this.ctx,W=960,H=540;c.clearRect(0,0,W,H);c.fillStyle='#070912';c.fillRect(0,0,W,H);
      if(this.id==='pacman')this.drawPacman();else if(this.id==='snake')this.drawSnake();else if(this.id==='invaders')this.drawInvaders();else if(this.id==='tetris')this.drawTetris();else if(this.id==='racing')this.drawRacing();else if(this.id==='football')this.drawFootball();else if(this.id==='flappy')this.drawFlappy();else if(this.id==='breakout')this.drawBreakout();else if(this.id==='memory')this.drawMemory();else if(this.id==='platform')this.drawPlatform();else if(this.id==='space3d')this.drawSpace();else if(this.id==='adventure')this.drawAdventure();
    }
    drawPacman(){const s=this.state,c=this.ctx;for(let y=0;y<s.map.length;y++)for(let x=0;x<s.map[y].length;x++){if(s.map[y][x]==='1'){c.fillStyle='#3933aa';c.fillRect(x*60+2,y*60+2,56,56)}}s.dots.forEach(d=>{c.fillStyle='#ffd24a';c.beginPath();c.arc(d.x*60+30,d.y*60+30,5,0,7);c.fill()});c.fillStyle='#ffd24a';c.beginPath();c.arc(s.p.x*60+30,s.p.y*60+30,22,.2,6.08);c.lineTo(s.p.x*60+30,s.p.y*60+30);c.fill()}
    drawSnake(){const s=this.state,c=this.ctx;c.strokeStyle='#ffffff08';for(let x=0;x<960;x+=32){c.beginPath();c.moveTo(x,0);c.lineTo(x,540);c.stroke()}for(let y=0;y<540;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(960,y);c.stroke()}c.fillStyle='#ff3d91';c.fillRect(s.food.x*32,s.food.y*32,30,30);s.snake.forEach((q,i)=>{c.fillStyle=i?'#32d583':'#9effc7';c.fillRect(q.x*32+2,q.y*32+2,28,28)})}
    drawInvaders(){const s=this.state,c=this.ctx;c.fillStyle='#20d9e9';c.fillRect(s.p.x,s.p.y,s.p.w,s.p.h);s.aliens.forEach(a=>{if(a.alive){c.fillStyle='#ff3d91';c.fillRect(a.x,a.y,a.w,a.h);c.fillStyle='#fff';c.fillRect(a.x+8,a.y+8,7,7);c.fillRect(a.x+30,a.y+8,7,7)}});c.fillStyle='#ffd24a';s.bullets.forEach(b=>c.fillRect(b.x,b.y,5,15))}
    drawTetris(){const s=this.state,c=this.ctx;c.strokeStyle='#ffffff12';s.board.forEach((r,y)=>r.forEach((v,x)=>{c.strokeRect(300+x*36,20+y*25,36,25);if(v){c.fillStyle='#7c4dff';c.fillRect(302+x*36,22+y*25,32,21)}}));c.fillStyle='#20d9e9';s.piece.shape.forEach((r,y)=>r.forEach((v,x)=>{if(v)c.fillRect(302+(s.piece.x+x)*36,22+(s.piece.y+y)*25,32,21)}))}
    drawRacing(){const s=this.state,c=this.ctx;c.fillStyle='#252936';c.fillRect(150,0,660,540);c.fillStyle='#111';c.fillRect(180,0,600,540);c.strokeStyle='#fff';c.setLineDash([35,35]);for(let x=380;x<=580;x+=200){c.beginPath();c.moveTo(x,0);c.lineTo(x,540);c.stroke()}c.setLineDash([]);c.fillStyle='#20d9e9';c.fillRect(s.p.x,s.p.y,s.p.w,s.p.h);s.cars.forEach((q,i)=>{c.fillStyle=i?'#ff3d91':'#ffd24a';c.fillRect(q.x,q.y,q.w,q.h)})}
    drawFootball(){const s=this.state,c=this.ctx;c.fillStyle='#15794b';c.fillRect(0,0,960,540);c.strokeStyle='#fff';c.lineWidth=4;c.strokeRect(60,40,840,460);c.strokeRect(380,40,200,110);c.fillStyle='#fff';c.beginPath();c.arc(s.ball.x,s.ball.y,s.ball.r,0,7);c.fill();c.fillStyle='#20d9e9';c.fillRect(s.p.x,s.p.y,s.p.w,s.p.h)}
    drawFlappy(){const s=this.state,c=this.ctx;c.fillStyle='#20d9e9';c.fillRect(0,0,960,540);c.fillStyle='#32d583';s.pipes.forEach(p=>{c.fillRect(p.x,0,90,p.gap-85);c.fillRect(p.x,p.gap+85,90,540)});c.fillStyle='#ffd24a';c.beginPath();c.arc(s.bird.x,s.bird.y,s.bird.r,0,7);c.fill()}
    drawBreakout(){const s=this.state,c=this.ctx;s.bricks.forEach((b,i)=>{if(b.alive){c.fillStyle=['#ff3d91','#7c4dff','#20d9e9','#ffd24a','#32d583'][Math.floor(i/10)%5];c.fillRect(b.x,b.y,b.w,b.h)}});c.fillStyle='#fff';c.fillRect(s.p.x,s.p.y,s.p.w,s.p.h);c.beginPath();c.arc(s.ball.x,s.ball.y,s.ball.r,0,7);c.fill()}
    drawMemory(){const s=this.state,c=this.ctx;c.font='bold 42px Heebo';c.textAlign='center';s.cards.forEach(q=>{c.fillStyle=q.open||q.done?'#7c4dff':'#20223a';c.fillRect(q.x,q.y,q.w,q.h);if(q.open||q.done){c.fillStyle='#fff';c.fillText(q.v,q.x+q.w/2,q.y+60)}})}
    drawPlatform(){const s=this.state,c=this.ctx;c.fillStyle='#131426';c.fillRect(0,0,960,540);s.plats.forEach(p=>{c.fillStyle='#7c4dff';c.fillRect(p.x,p.y,p.w,p.h)});s.coins.forEach(q=>{c.fillStyle='#ffd24a';c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill()});c.fillStyle='#20d9e9';c.fillRect(s.p.x,s.p.y,s.p.w,s.p.h)}
    drawSpace(){const s=this.state,c=this.ctx;c.fillStyle='#070912';c.fillRect(0,0,960,540);c.fillStyle='#fff';s.stars.forEach(q=>{q.y+=q.z*2;if(q.y>540)q.y=0;c.fillRect(q.x,q.y,2,2)});c.fillStyle='#20d9e9';c.beginPath();c.moveTo(s.ship.x,s.ship.y);c.lineTo(s.ship.x-28,s.ship.y+38);c.lineTo(s.ship.x+28,s.ship.y+38);c.fill();c.fillStyle='#ff3d91';s.rocks.forEach(r=>{if(r.y<600){c.beginPath();c.arc(r.x,r.y,r.size,0,7);c.fill()}});c.fillStyle='#ffd24a';s.shots.forEach(b=>c.fillRect(b.x-3,b.y,6,18))}
    drawAdventure(){const s=this.state,c=this.ctx;c.fillStyle='#172b21';c.fillRect(0,0,960,540);c.strokeStyle='#ffffff10';for(let x=0;x<960;x+=60){c.beginPath();c.moveTo(x,0);c.lineTo(x,540);c.stroke()}for(let y=0;y<540;y+=60){c.beginPath();c.moveTo(0,y);c.lineTo(960,y);c.stroke()}c.fillStyle='#ffd24a';s.treasures.forEach(t=>{c.fillRect(t.x-15,t.y-12,30,24)});c.fillStyle='#ff3d91';s.enemies.forEach(e=>c.fillRect(e.x-15,e.y-15,30,30));c.fillStyle='#20d9e9';c.fillRect(s.p.x,s.p.y,s.p.w,s.p.h)}
  }
  window.AmigoEngine=GameEngine;
})();
