(function(){
const $=s=>document.querySelector(s);let ticketBlob=null,objectUrl=null;
function makeTicket(){
 const canvas=document.createElement('canvas');canvas.width=1600;canvas.height=1040;const c=canvas.getContext('2d');
 const dark='#254b4b',gold='#ad8054',muted='#789087',paper='#f0ebe0';
 c.fillStyle='#19363b';c.fillRect(0,0,1600,1040);
 c.fillStyle=paper;c.fillRect(70,70,1460,900);c.fillStyle='#d8e1d7';c.fillRect(1170,70,360,900);
 c.strokeStyle='#a6b7a9';c.lineWidth=2;c.setLineDash([8,10]);c.beginPath();c.moveTo(1170,90);c.lineTo(1170,950);c.stroke();c.setLineDash([]);
 c.fillStyle=muted;c.font='22px sans-serif';c.fillText('THE SEA LEADS ME HOME',120,130);c.textAlign='right';c.fillText('BOARDING PASS',1120,130);c.textAlign='left';
 c.strokeStyle='#b9c8bc';c.beginPath();c.moveTo(120,155);c.lineTo(1120,155);c.stroke();
 c.fillStyle=dark;c.font='64px Georgia, serif';c.fillText('BOARDING PASS',120,245);
 c.fillStyle=gold;c.font='54px VoyageScript, cursive';c.fillText('A little voyage',690,240);
 function label(t,x,y){c.fillStyle=muted;c.font='20px sans-serif';c.fillText(t,x,y)}
 function value(t,x,y,max){c.fillStyle=dark;c.font='38px "Songti SC", "Microsoft YaHei", serif';c.fillText(t,x,y,max)}
 label('FROM / 出发地',120,315);value($('#ticketOrigin').textContent,120,365,430);
 label('TO / 目的地',120,430);value('辽宁南部',120,480,400);
 label('SEAT / 座位',120,550);value('靠窗的位置',120,600,330);
 label('BOARDING / 登船',120,675);value('现在',120,725,300);
 c.fillStyle='#d9bb91';c.beginPath();c.arc(875,454,90,0,Math.PI*2);c.fill();
 c.strokeStyle=dark;c.lineWidth=5;c.fillStyle='#f0ebe0';c.beginPath();c.moveTo(700,540);c.lineTo(760,540);c.lineTo(775,480);c.lineTo(955,480);c.lineTo(980,540);c.lineTo(1005,540);c.stroke();c.fill();
 c.beginPath();c.rect(805,435,115,45);c.moveTo(830,435);c.lineTo(830,410);c.lineTo(895,410);c.lineTo(895,435);c.stroke();c.fill();
 c.beginPath();c.moveTo(860,410);c.lineTo(860,380);c.lineTo(915,390);c.lineTo(860,398);c.stroke();
 c.fillStyle='#395e60';c.beginPath();c.moveTo(665,540);c.lineTo(1025,540);c.lineTo(982,600);c.lineTo(735,600);c.quadraticCurveTo(690,600,665,540);c.fill();
 c.strokeStyle='#789a91';c.lineWidth=4;for(let j=0;j<2;j++){c.beginPath();for(let x=645;x<1050;x+=3){const y=615+j*18+Math.sin((x-645)/24)*5;x===645?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()}
 label('SAILING TOWARDS THE SHORE',735,675);c.strokeStyle='#aebdb2';c.beginPath();c.moveTo(120,805);c.lineTo(1120,805);c.stroke();label('WINDOW SEAT  ·  ONE WAY TO THE SEA',120,855);
 c.fillStyle=dark;c.font='28px "Songti SC", "Microsoft YaHei", serif';c.fillText('愿你在这片海边，',1210,225);c.fillText('找到一点熟悉的温暖。',1210,270);
 c.fillStyle=gold;c.font='38px VoyageScript, cursive';c.fillText('May the sea bring',1210,345);c.fillText('you a little warmth.',1210,390);
 const url=location.origin+location.pathname.replace(/index\.html$/,'');const qr=new LocalQR(-1,LocalQRError.M);qr.addData(url);qr.make();const n=qr.getModuleCount(),size=228,unit=size/(n+8),qx=1234,qy=492;c.fillStyle='#ffffff';c.fillRect(qx,qy,size,size);c.fillStyle=dark;for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))c.fillRect(Math.floor(qx+(x+4)*unit),Math.floor(qy+(y+4)*unit),Math.ceil(unit),Math.ceil(unit));
 c.fillStyle=dark;c.font='20px sans-serif';c.fillText('扫码，和我一起去海边',1210,765);c.fillStyle=muted;c.font='17px sans-serif';c.fillText('THE SEA LEADS ME HOME',1210,810);return canvas;
}
$('#saveTicket').addEventListener('click',async()=>{try{if(document.fonts)await document.fonts.ready;const canvas=makeTicket();canvas.toBlob(blob=>{if(!blob){alert('图片生成失败，请重试。');return}if(objectUrl)URL.revokeObjectURL(objectUrl);ticketBlob=blob;objectUrl=URL.createObjectURL(blob);$('#savedTicketPreview').src=objectUrl;$('#downloadTicket').href=objectUrl;$('#ticketModal').classList.remove('hidden')},'image/png')}catch(err){console.error(err);alert('图片生成失败，请重试。')}});
$('#closeTicketModal').addEventListener('click',()=>$('#ticketModal').classList.add('hidden'));$('#ticketModal').addEventListener('click',e=>{if(e.target===$('#ticketModal'))$('#ticketModal').classList.add('hidden')});document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#ticketModal').classList.add('hidden')});
$('#shareTicket').addEventListener('click',async()=>{if(!ticketBlob)return;const file=new File([ticketBlob],'my-sea-voyage-ticket.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'我的海上船票'})}catch(e){if(e.name!=='AbortError')alert('请长按图片保存到相册，或使用下载按钮。')}}else alert('请长按图片保存到相册，或使用下载按钮。')});
})();
