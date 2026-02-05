const body = document.body;

const header = document.createElement("h1");
header.textContent = "DOM Exploration Example";
body.appendChild(header);

const mainSection = document.createElement("div");
mainSection.id = "mainSection";
mainSection.className = "main-sec";
body.appendChild(mainSection);

mainSection.style.padding = "15px";
mainSection.style.backgroundColor = "#f9f9f9";

for(let i=1;i<=5;i++){
    const p = document.createElement("p");
    p.textContent = "Content Paragraph " + i;
    mainSection.appendChild(p);
}

const foundById = document.getElementById("mainSection");
const foundByClass = document.getElementsByClassName("main-sec");
const foundByTag = document.getElementsByTagName("p");

const qsSection = document.querySelector("#mainSection");
const qsaParagraphs = document.querySelectorAll("p");

qsaParagraphs[0].textContent = "Intro Paragraph 1";
qsaParagraphs[1].textContent = "Intro Paragraph 2";
qsaParagraphs[2].textContent = "Intro Paragraph 3";

const redBox = document.createElement("div");
redBox.id = "redBox";
redBox.textContent = "Red Box";
body.appendChild(redBox);

redBox.style.width = "120px";
redBox.style.height = "60px";
redBox.style.backgroundColor = "#ff4444";
redBox.style.margin = "6px";

const yellowBox = document.createElement("div");
yellowBox.id = "yellowBox";
yellowBox.textContent = "Yellow Box";
body.appendChild(yellowBox);

yellowBox.style.width = "120px";
yellowBox.style.height = "60px";
yellowBox.style.backgroundColor = "#ffcc00";
yellowBox.style.margin = "6px";

const blueBox = document.createElement("div");
blueBox.id = "blueBox";
blueBox.textContent = "Blue Box";
body.appendChild(blueBox);

blueBox.style.width = "120px";
blueBox.style.height = "60px";
blueBox.style.backgroundColor = "#0099ff";
blueBox.style.margin = "6px";

const paraBlue = document.createElement("p");
paraBlue.textContent = "Extra Text";
mainSection.appendChild(paraBlue);

const allH3 = document.getElementsByTagName("h1");
const allP = document.getElementsByTagName("p");

allH3[0].style.color = "purple";
allP[0].style.fontSize = "15px";
allP[1].style.fontSize = "17px";

const wrapper1 = document.createElement("div");
wrapper1.className = "containerWrap";
wrapper1.textContent = "Wrapper One";
mainSection.appendChild(wrapper1);

const wrapper2 = document.createElement("div");
wrapper2.className = "containerWrap";
wrapper2.textContent = "Wrapper Two";
mainSection.appendChild(wrapper2);

const wrapper3 = document.createElement("div");
wrapper3.className = "containerWrap";
wrapper3.textContent = "Wrapper Three";
mainSection.appendChild(wrapper3);

const allWrappers = document.getElementsByClassName("containerWrap");
allWrappers[0].style.backgroundColor = "#eee";
allWrappers[1].style.backgroundColor = "#ddd";
allWrappers[2].style.backgroundColor = "#ccc";

const btn1 = document.createElement("button");
btn1.textContent = "Save";
btn1.setAttribute("data-role","save");
mainSection.appendChild(btn1);

const btn2 = document.createElement("button");
btn2.textContent = "Load";
btn2.setAttribute("data-role","load");
mainSection.appendChild(btn2);

const btn3 = document.createElement("button");
btn3.textContent = "Remove";
btn3.setAttribute("data-role","remove");
mainSection.appendChild(btn3);

const role1 = btn1.getAttribute("data-role");
const role2 = btn2.getAttribute("data-role");
const role3 = btn3.getAttribute("data-role");

btn3.removeAttribute("data-role");
const hasRole1 = btn1.hasAttribute("data-role");
const hasRole2 = btn2.hasAttribute("data-role");
const hasRole3 = btn3.hasAttribute("data-role");

const panelBox = document.createElement("div");
panelBox.innerHTML = "<p>Initial Panel Text</p>";
mainSection.appendChild(panelBox);

panelBox.innerHTML = "<p>Updated Panel Text</p>";

const labelName = document.createElement("label");
labelName.textContent = "Username:";
mainSection.appendChild(labelName);

const inputUser = document.createElement("input");
inputUser.type = "text";
inputUser.value = "Anonymous";
mainSection.appendChild(inputUser);

const userProp = inputUser.value;
const userAttr = inputUser.getAttribute("value");

inputUser.value = "Updated Anonymous";

const navBar = document.createElement("nav");
mainSection.appendChild(navBar);

const linkHome = document.createElement("a");
linkHome.textContent = "Home";
navBar.appendChild(linkHome);

const linkServices = document.createElement("a");
linkServices.textContent = "Services";
navBar.appendChild(linkServices);

const linkContact = document.createElement("a");
linkContact.textContent = "Contact";
navBar.appendChild(linkContact);

const navKids = navBar.children;
const navNodes = navBar.childNodes;
const navFirstChild = navBar.firstChild;
const navLastChild = navBar.lastChild;

const dataTable = document.createElement("table");
mainSection.appendChild(dataTable);

const rowA = document.createElement("tr");
dataTable.appendChild(rowA);

const colA1 = document.createElement("td");
colA1.textContent = "Row1 Col1";
rowA.appendChild(colA1);

const colA2 = document.createElement("td");
colA2.textContent = "Row1 Col2";
rowA.appendChild(colA2);

const rowB = document.createElement("tr");
dataTable.appendChild(rowB);

const colB1 = document.createElement("td");
colB1.textContent = "Row2 Col1";
rowB.appendChild(colB1);

const colB2 = document.createElement("td");
colB2.textContent = "Row2 Col2";
rowB.appendChild(colB2);

dataTable.style.border = "1px solid #000";
colA1.style.border = "1px solid #000";
colA2.style.border = "1px solid #000";
colB1.style.border = "1px solid #000";
colB2.style.border = "1px solid #000";

const pageFooter = document.createElement("footer");
pageFooter.textContent = "Page Footer";
mainSection.appendChild(pageFooter);

const cloneFooter = pageFooter.cloneNode(true);
mainSection.appendChild(cloneFooter);

const removeP = paraBlue;
mainSection.removeChild(removeP);

const summary = {
    h1Count: allH3.length,
    paragraphCount: document.getElementsByTagName("p").length,
    wrapperCount: allWrappers.length,
    buttonCount: document.getElementsByTagName("button").length,
    navCount: navBar.children.length,
    tableRows: dataTable.rows.length,
    hasBtn1: hasRole1,
    hasBtn2: hasRole2,
    hasBtn3: hasRole3
};

window.domSummary = summary;
