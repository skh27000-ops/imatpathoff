const fs=require('fs');
const html=fs.readFileSync('question-bank.html','utf8');
const m=html.match(/const subjects = (\[[\s\S]*?\]);\s*\n/);
let subjects=JSON.parse(m[1]);
const ct=subjects.find(s=>s.id==='critical-thinking');
const ch=ct.chapters.find(c=>c.id==='logical-reasoning');
const q=(q,o,c,s)=>({question:q,options:o,correct:c,solution:s});
const add=[
q("If all A are B, and some B are C, what can we conclude?",["All A are C","Some A are C","No A are C","Some C are A","Cannot determine"],4,"Cannot determine relationship between A and C from given premises."),
q("Statement: 'If it rains, the ground gets wet.' The ground is wet. What can we conclude?",["It rained","It did not rain","It might have rained or something else caused wetness","The ground is always wet","Rain is the only cause"],2,"Wet ground doesn't prove rain (affirming the consequent fallacy)."),
q("Which is a valid syllogism?",["All dogs are mammals. All mammals are animals. Therefore, all dogs are animals","All dogs are mammals. Some animals are dogs. Therefore, all mammals are dogs","Some dogs are brown. All brown things are mammals. Therefore, all dogs are mammals","All mammals are dogs. All dogs are brown. Therefore, all mammals are brown","None"],0,"Valid: transitive property of categorical syllogism."),
q("If P → Q is true, which is the contrapositive?",["Q → P","¬P → ¬Q","¬Q → ¬P","P → ¬Q","¬P → Q"],2,"Contrapositive of P→Q is ¬Q→¬P (logically equivalent)."),
q("Statement: 'Either I study or I fail.' I did not fail. What follows?",["I studied","I did not study","I might have studied or not","I will fail","Neither"],0,"Disjunctive syllogism: if P∨Q and ¬Q, then P."),
q("Which argument commits the fallacy of affirming the consequent?",["If A then B. B is true. Therefore A","If A then B. A is true. Therefore B","If A then B. Not A. Therefore not B","If A then B. Not B. Therefore not A","None"],0,"Affirming consequent: B true doesn't prove A true."),
q("All roses are flowers. Some flowers are red. What follows?",["All roses are red","Some roses are red","No roses are red","Some red things are roses","Cannot determine"],4,"Cannot determine if roses are among the red flowers."),
q("If 'Some A are B' is true, which must be false?",["Some B are A","All A are B","No A are B","Some A are not B","All B are A"],2,"'Some A are B' and 'No A are B' are contradictory."),
q("Statement: 'Only students can enter the library.' John entered the library. What follows?",["John is a student","John is not a student","John might be a student or not","Only students can enter","Library is for students"],0,"'Only A can B' means B→A. John entered → John is student."),
q("Which is an example of modus ponens?",["If P then Q. P. Therefore Q","If P then Q. Q. Therefore P","If P then Q. Not P. Therefore not Q","If P then Q. Not Q. Therefore not P","None"],0,"Modus ponens: P→Q, P, therefore Q."),
q("If 'All A are B' and 'No B are C' are true, what follows?",["All A are C","No A are C","Some A are C","Some A are not C","Cannot determine"],1,"If A⊆B and B∩C=∅, then A∩C=∅. No A are C."),
q("Statement: 'If you study hard, you will pass.' You did not pass. What follows?",["You did not study hard","You studied hard","You might have studied or not","Studying guarantees passing","Passing requires studying"],0,"Modus tollens: P→Q, ¬Q, therefore ¬P."),
q("Which argument form is invalid?",["Modus ponens","Modus tollens","Disjunctive syllogism","Affirming the consequent","Hypothetical syllogism"],3,"Affirming consequent is a logical fallacy."),
q("If 'Some A are not B' is true, which must be true?",["Some B are not A","All A are not B","No A are B","Some A are B","None"],0,"If some A are not B, then some B are not A (by conversion of particular negative)."),
q("Statement: 'Every politician is honest.' This is false. What is true?",["No politician is honest","Some politicians are not honest","All politicians are dishonest","Some politicians are honest","Cannot determine"],1,"Negation of 'all A are B' is 'some A are not B'."),
q("Which is a valid hypothetical syllogism?",["If P then Q. If Q then R. Therefore if P then R","If P then Q. If R then P. Therefore if Q then R","If P then Q. If Q then R. Therefore if R then P","If P then Q. If not P then not Q. Therefore not R","None"],0,"Valid chain: P→Q, Q→R, therefore P→R."),
q("Statement: 'Unless it rains, the game will be played.' It rained. What follows?",["The game was played","The game was not played","The game might be played or not","Rain always cancels games","The game is indoors"],1,"'Unless P, Q' means if not P then Q. P (rain) is true, so Q's truth is unknown."),
q("If 'No A are B' and 'Some B are C' are true, what follows?",["No A are C","Some A are C","Some C are not A","All C are A","Cannot determine"],2,"Since no A are B, and some B are C, those C that are B cannot be A. So some C are not A."),
q("Which is the negation of 'If P then Q'?",["If not P then not Q","P and not Q","Not P and Q","P or not Q","Not P or Q"],1,"Negation of P→Q is P∧¬Q (P true but Q false)."),
q("Statement: 'All but one student passed.' What does this mean?",["One student failed","All students passed","No students passed","Most students passed","One student passed"],0,"'All but one' means all except one, so one failed.")];
ch.questions.push(...add);
const out=html.replace(m[1],JSON.stringify(subjects,null,2));
fs.writeFileSync('question-bank.html',out,'utf8');
console.log('Logical Reasoning: now '+ch.questions.length+' questions');
