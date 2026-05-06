const fs=require('fs');
const html=fs.readFileSync('question-bank.html','utf8');
const m=html.match(/const subjects = (\[[\s\S]*?\]);\s*\n/);
let subjects=JSON.parse(m[1]);
const ps=subjects.find(s=>s.id==='problem-solving');
const ch=ps.chapters.find(c=>c.id==='logical-deduction');
const q=(q,o,c,s)=>({question:q,options:o,correct:c,solution:s});
const add=[
q("If A > B, B > C, and C > D, which is true?",["A > D","D > A","A = D","Cannot determine","A < D"],0,"Transitive property: A > B > C > D, so A > D."),
q("All squares are rectangles. All rectangles are quadrilaterals. What follows?",["All squares are quadrilaterals","All quadrilaterals are squares","Some squares are not quadrilaterals","No relationship","Cannot determine"],0,"Transitive: squares ⊆ rectangles ⊆ quadrilaterals, so squares ⊆ quadrilaterals."),
q("If it is Tuesday, then I have math class. I do not have math class today. What day is it?",["Tuesday","Not Tuesday","Monday","Wednesday","Cannot determine"],1,"Modus tollens: P→Q, ¬Q, therefore ¬P. Not Tuesday."),
q("Five people are in a line: A, B, C, D, E. A is not first or last. B is between A and C. D is last. Who is first?",["A","B","C","E","Cannot determine"],3,"D is last. A not first/last. B between A and C. Only E can be first."),
q("If all cats are mammals, and Fluffy is a cat, what is Fluffy?",["A mammal","Not a mammal","A dog","Cannot determine","A bird"],0,"Syllogism: All cats are mammals. Fluffy is a cat. Therefore Fluffy is a mammal."),
q("Statement: 'Either I go to the gym or I stay home.' I went to the gym. What follows?",["I stayed home","I did not stay home","I might have done both","Neither","Cannot determine"],1,"Exclusive or: if one is true, the other is false."),
q("If x > 5 and y < 3, which is true?",["x > y","x < y","x = y","Cannot determine","x + y > 8"],0,"x > 5, y < 3, so x > 5 > 3 > y, therefore x > y."),
q("All doctors are educated. Some educated people are rich. What follows?",["All doctors are rich","Some doctors are rich","No doctors are rich","Some rich people are doctors","Cannot determine"],4,"Cannot determine if doctors are among the rich educated people."),
q("If P implies Q, and Q implies R, what does P imply?",["Not R","R","P","Q","Cannot determine"],1,"Hypothetical syllogism: P→Q, Q→R, therefore P→R."),
q("Three friends: Alice is taller than Bob. Bob is taller than Carol. Who is shortest?",["Alice","Bob","Carol","Cannot determine","All equal"],2,"Alice > Bob > Carol, so Carol is shortest."),
q("If 'No A are B' and 'Some B are C' are true, what must be true?",["Some C are not A","All C are A","No C are A","Some A are C","Cannot determine"],0,"Since no A are B, and some B are C, those C that are B cannot be A."),
q("Statement: 'If it snows, schools close.' Schools are closed. What follows?",["It snowed","It did not snow","It might have snowed or not","Schools never close","Snow always closes schools"],2,"Affirming consequent: closed schools don't prove snow (could be other reasons)."),
q("A, B, C, D are four numbers. A is largest. D is smallest. B > C. What is the order?",["A > B > C > D","A > C > B > D","D > C > B > A","Cannot determine","A > D > C > B"],0,"A largest, D smallest, B > C, so A > B > C > D."),
q("If all roses are flowers and some flowers are red, what follows?",["All roses are red","Some roses are red","No roses are red","Some red things are roses","Cannot determine"],4,"Cannot determine if roses are among the red flowers."),
q("Statement: 'Only citizens can vote.' John voted. What follows?",["John is a citizen","John is not a citizen","John might be a citizen or not","Only citizens can vote","Voting requires citizenship"],0,"'Only A can B' means B→A. John voted → John is citizen."),
q("If x + y = 10 and x > y, which could be true?",["x = 4, y = 6","x = 6, y = 4","x = 5, y = 5","x = 3, y = 7","x = 2, y = 8"],1,"x + y = 10, x > y. Only x=6, y=4 satisfies both."),
q("All birds have feathers. Penguins have feathers. What follows?",["Penguins are birds","Penguins are not birds","All birds are penguins","Some birds are penguins","Cannot determine"],4,"Affirming consequent: having feathers doesn't prove being a bird."),
q("If 'Some A are B' and 'No B are C' are true, what follows?",["Some A are not C","All A are not C","Some A are C","No A are C","Cannot determine"],0,"Some A are B, and no B are C, so those A that are B cannot be C. Thus some A are not C."),
q("Statement: 'I will go if you go.' You did not go. What follows?",["I did not go","I went","I might go or not","We both go","Neither goes"],2,"P→Q, ¬Q does not determine P (denying the antecedent fallacy)."),
q("Five cards: 2, 4, 6, 8, 10. One is removed. The sum of remaining is 28. Which was removed?",["2","4","6","8","10"],1,"Total=30. 30-28=2. Wait, 2+4+6+8+10=30. 30-28=2. So 2 was removed.")];
ch.questions.push(...add);
const out=html.replace(m[1],JSON.stringify(subjects,null,2));
fs.writeFileSync('question-bank.html',out,'utf8');
console.log('Logical Deduction: now '+ch.questions.length+' questions');
