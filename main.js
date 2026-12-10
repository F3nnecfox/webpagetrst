const Node = {
    Node: {
        country: "";
        id: “”;//number
        when: [“”,0,0,0];//BC or AC,y,m,d
        name: “”;
        who: “”;
        content: “”; //markdown file path
        from: []; //ids
    }
}
//データ構造だけここに
const Nodes = document.getElementbyID("nodes");
for(let i = 1; i<2000;i++){
    Nodes.insertAdjacentHTML("beforeend",`<br><div id=${i}>${i}</div></br>`);
}
//Nodes.insertAdjacentHTML("afterend",`<div id=${Node.id}>${Node.country}+${Node.who}+${Node.name}</div>);















