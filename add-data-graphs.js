const fs=require('fs');
const html=fs.readFileSync('question-bank.html','utf8');
const m=html.match(/const subjects = (\[[\s\S]*?\]);\s*\n/);
let subjects=JSON.parse(m[1]);
const da=subjects.find(s=>s.id==='data-analysis');
const ch=da.chapters.find(c=>c.id==='graphs-charts');
const q=(q,o,c,s)=>({question:q,options:o,correct:c,solution:s});
const add=[
q("A line graph shows temperature over 6 hours: 20°,22°,25°,28°,26°,24°. What is the average temperature?",["24.17°","25°","26°","27°","23°"],0,"Sum=145. Avg=145/6≈24.17°."),
q("A bar chart shows sales: Jan 50, Feb 65, Mar 45, Apr 70. What is the percentage increase from Jan to Apr?",["20%","30%","40%","50%","35%"],2,"Increase=20. %=20/50×100=40%."),
q("A pie chart has 5 equal sectors. What angle does each sector represent?",["36°","45°","60°","72°","90°"],3,"360°/5=72°."),
q("A scatter plot shows points (1,2),(2,4),(3,6),(4,8). What is the relationship?",["No correlation","Positive linear","Negative linear","Exponential","Parabolic"],1,"y=2x, positive linear."),
q("A histogram shows frequency distribution: 0-10 (5), 10-20 (12), 20-30 (8), 30-40 (3). What is the modal class?",["0-10","10-20","20-30","30-40","None"],1,"Highest frequency is 12 in class 10-20."),
q("A line graph shows company profit: Year1 $10M, Year2 $15M, Year3 $12M, Year4 $20M. What is the total profit over 4 years?",["$47M","$57M","$50M","$57M","$45M"],1,"Total=10+15+12+20=$57M."),
q("A bar chart compares 4 products: A=30, B=45, C=25, D=40. What is the ratio of B to D?",["9:8","8:9","3:4","4:3","1:1"],0,"B:D=45:40=9:8."),
q("A scatter plot shows negative correlation. As x increases, y:",["Increases","Decreases","Stays constant","Randomly varies","Becomes zero"],1,"Negative correlation means y decreases as x increases."),
q("A pie chart shows expenses: Rent 30%, Food 25%, Transport 20%, Others 25%. If total is $2000, how much is spent on rent?",["$400","$500","$600","$700","$800"],2,"Rent=30% of $2000=$600."),
q("A line graph shows population growth: 2010 (100K), 2015 (120K), 2020 (150K). What is the average annual growth rate?",["4%","5%","6%","7%","8%"],3,"Total growth=50K over 10 years. Avg rate=50/100/10=5% per year. Actually 50/100=50% over 10 years, so 5% annually.")];
ch.questions.push(...add);
const out=html.replace(m[1],JSON.stringify(subjects,null,2));
fs.writeFileSync('question-bank.html',out,'utf8');
console.log('Graphs: now '+ch.questions.length+' questions');
