const fs=require('fs');
const html=fs.readFileSync('question-bank.html','utf8');
const m=html.match(/const subjects = (\[[\s\S]*?\]);\s*\n/);
let subjects=JSON.parse(m[1]);
const da=subjects.find(s=>s.id==='data-analysis');
const ch=da.chapters.find(c=>c.id==='probability-risk');
const q=(q,o,c,s)=>({question:q,options:o,correct:c,solution:s});
const add=[
q("A study shows 80% of patients recover with Treatment A, 70% with Treatment B. What is the relative risk of Treatment B compared to A?",["0.875","1.14","0.7","1.3","0.9"],0,"RR=70%/80%=0.875. Treatment B has 12.5% lower success rate."),
q("If the probability of an event is 0.05, what is the odds ratio?",["1:19","1:20","5:95","1:0.05","19:1"],0,"Odds=P/(1-P)=0.05/0.95=1/19."),
q("A test has 95% sensitivity and 90% specificity. If disease prevalence is 10%, what is the probability a positive result is true positive?",["~51%","~68%","~85%","~95%","~10%"],0,"PPV=(0.95×0.1)/((0.95×0.1)+(0.1×0.9))=0.095/0.185≈51%."),
q("The risk of side effect is 2% for Drug X, 5% for Drug Y. What is the absolute risk reduction?",["3%","2.5%","1%","0.4%","2%"],0,"ARR=5%-2%=3%."),
q("A cohort study shows 50 cases out of 1000 exposed, 20 cases out of 1000 unexposed. What is the relative risk?",["2.5","0.4","30","2.0","1.5"],0,"RR=(50/1000)/(20/1000)=50/20=2.5."),
q("If NNT (Number Needed to Treat) is 20, what is the absolute risk reduction?",["5%","2%","10%","1%","20%"],0,"ARR=1/NNT=1/20=5%."),
q("A study reports p-value of 0.03. At α=0.05, the result is:",["Not significant","Significant","Borderline","Inconclusive","Highly significant"],1,"p<0.05, so statistically significant."),
q("The 95% confidence interval for a mean is [45, 55]. What is the margin of error?",["5","10","2.5","50","55"],0,"MOE=(55-45)/2=5."),
q("If Type I error (α) is 0.05, what is the probability of false positive?",["5%","95%","0.5%","50%","1%"],0,"Type I error = false positive rate = α = 5%."),
q("A screening test has 99% sensitivity. If 100 diseased people are tested, how many will test positive?",["99","1","95","90","100"],0,"Sensitivity=TP/(TP+FN). 99% of 100=99 true positives.")];
ch.questions.push(...add);
const out=html.replace(m[1],JSON.stringify(subjects,null,2));
fs.writeFileSync('question-bank.html',out,'utf8');
console.log('Probability: now '+ch.questions.length+' questions');
