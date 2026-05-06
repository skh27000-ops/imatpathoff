const fs=require('fs');
const html=fs.readFileSync('question-bank.html','utf8');
const m=html.match(/const subjects = (\[[\s\S]*?\]);\s*\n/);
let subjects=JSON.parse(m[1]);
const da=subjects.find(s=>s.id==='data-analysis');
const ch=da.chapters.find(c=>c.id==='experimental-design');
const q=(q,o,c,s)=>({question:q,options:o,correct:c,solution:s});
const add=[
q("In a randomized controlled trial, what is the purpose of randomization?",["Reduce cost","Eliminate bias","Increase sample size","Simplify analysis","Improve adherence"],1,"Randomization balances confounding variables between groups, reducing selection bias."),
q("What is a double-blind study?",["Neither researchers nor participants know treatment assignment","Only researchers are blinded","Only participants are blinded","No blinding used","Statistical blinding"],0,"Double-blind means both researchers and participants don't know who gets which treatment."),
q("A study with 100 participants has 20% dropout rate. How many completed?",["80","20","100","90","85"],0,"20% of 100=20 dropped. 100-20=80 completed."),
q("What is a confounding variable?",["The main outcome variable","A variable that affects both exposure and outcome","The treatment variable","A measurement error","The control group"],1,"Confounder influences both independent and dependent variables, potentially causing spurious associations."),
q("In experimental design, what is a placebo?",["Active treatment","Inactive substance given to control group","Statistical test","Sample size calculation","Ethical review"],1,"Placebo is inactive treatment given to control group to account for placebo effect."),
q("What is selection bias?",["Random error in measurement","Systematic error in participant selection","Type I error","Type II error","Sampling with replacement"],1,"Selection bias occurs when sample is not representative of population due to non-random selection."),
q("A study compares Drug A vs Drug B. What is the control group?",["Drug A group","Drug B group","No treatment or placebo group","All participants","Researchers"],2,"Control group receives no treatment or placebo for comparison."),
q("What is external validity?",["Internal consistency of results","Generalizability to real-world settings","Statistical significance","Sample size adequacy","Randomization success"],1,"External validity refers to how well results generalize to other populations/settings."),
q("What is a crossover study design?",["Parallel groups","Participants receive all treatments in random order","Single group only","No control group","Observational only"],1,"Crossover: each participant receives multiple treatments in different periods."),
q("What is the purpose of a power analysis?",["Calculate p-value","Determine required sample size","Check normality","Analyze variance","Validate data"],1,"Power analysis calculates sample size needed to detect an effect of given size.")];
ch.questions.push(...add);
const out=html.replace(m[1],JSON.stringify(subjects,null,2));
fs.writeFileSync('question-bank.html',out,'utf8');
console.log('Experimental: now '+ch.questions.length+' questions');
