const fs=require('fs');
const html=fs.readFileSync('question-bank.html','utf8');
const m=html.match(/const subjects = (\[[\s\S]*?\]);\s*\n/);
let subjects=JSON.parse(m[1]);
const ct=subjects.find(s=>s.id==='critical-thinking');
const ch=ct.chapters.find(c=>c.id==='correlation-causation');
const q=(q,o,c,s)=>({question:q,options:o,correct:c,solution:s});
const add=[
q("Study shows ice cream sales and drowning deaths both increase in summer. What is the relationship?",["Ice cream causes drowning","Drowning causes ice cream sales","Correlation due to confounding variable (temperature)","No relationship","Coincidence"],2,"Both increase due to hot weather (confounder), not causal."),
q("A study finds that people who drink coffee live longer. What can we conclude?",["Coffee causes longer life","Coffee drinkers are healthier","Correlation does not imply causation","Everyone should drink coffee","Coffee has no effect"],2,"Observational study shows correlation, not causation. Confounding factors may exist."),
q("Which is an example of spurious correlation?",["Smoking and lung cancer","Study time and grades","Ice cream and crime rates","Exercise and heart health","Diet and weight"],2,"Ice cream and crime may correlate due to seasonal factors, not causation."),
q("A study shows vaccinated people have lower disease rates. What strengthens causal claim?",["Randomized controlled trial","Observational study","Survey data","Case study","Expert opinion"],0,"RCT provides strongest evidence for causation by controlling confounders."),
q("What is a confounding variable?",["The independent variable","A variable that influences both exposure and outcome","The dependent variable","A measurement error","The control group"],1,"Confounder affects both variables, creating false correlation."),
q("Study: Cities with more police have higher crime rates. What explains this?",["Police cause crime","High-crime cities hire more police (reverse causation)","Correlation is coincidental","Police are ineffective","Crime reporting is better"],1,"Reverse causation: high crime leads to more police hiring."),
q("What is needed to establish causation?",["Correlation only","Temporal relationship, dose-response, consistency, mechanism","Large sample size","Statistical significance","Expert consensus"],1,"Causal criteria include temporal precedence, dose-response, consistency, and plausible mechanism."),
q("A drug trial shows treatment group improves more than placebo. What strengthens causation?",["Large sample size","Randomization and blinding","Short study duration","Convenient sampling","Multiple endpoints"],1,"Randomization and blinding reduce bias, strengthening causal inference."),
q("What is reverse causation?",["A causes B when B actually causes A","No relationship between A and B","A and B cause each other","Random coincidence","Statistical error"],0,"Direction of causality is opposite to assumed."),
q("Study: Children who watch more TV have lower grades. What is a plausible alternative explanation?",["TV causes lower grades","Lower grades cause more TV watching","Third variable (e.g., socioeconomic status)","TV is educational","Grades are subjective"],2,"Socioeconomic status may affect both TV time and academic performance."),
q("What is the 'post hoc ergo propter hoc' fallacy?",["Correlation implies causation","After this, therefore because of this","Sample size too small","Confirmation bias","Survivorship bias"],1,"Assuming causation based solely on temporal sequence."),
q("A study finds correlation between A and B. What is the first step before claiming causation?",["Publish results","Implement policy","Check for confounding variables","Increase sample size","Replicate study"],2,"Must rule out confounding variables and alternative explanations."),
q("What is a dose-response relationship?",["No relationship between dose and effect","Linear increase in effect with dose","Threshold effect","Random effect","Inverse relationship"],1,"Stronger evidence for causation when higher exposure leads to stronger effect."),
q("Study: People who use sunscreen have less skin cancer. What weakens causal claim?",["Observational design","RCT design","Large sample","Long follow-up","Biological plausibility"],0,"Observational studies cannot establish causation due to potential confounding."),
q("What is selection bias in correlation studies?",["Random error","Systematic difference between groups","Type I error","Type II error","Measurement error"],1,"Non-random selection creates spurious correlations."),
q("A correlation of r=0.9 indicates:",["Strong positive correlation","Strong negative correlation","Weak correlation","No correlation","Perfect correlation"],0,"r=0.9 is strong positive linear correlation."),
q("What is the difference between association and causation?",["No difference","Association is statistical, causation is mechanistic","Association is stronger","Causation is weaker","They are synonymous"],1,"Association shows relationship; causation requires one variable to directly affect another."),
q("Study: Exercise reduces depression risk. What would strengthen causation?",["Cross-sectional study","Longitudinal RCT with biological mechanism","Survey data","Case reports","Expert opinion"],1,"Longitudinal RCT with mechanism provides strongest causal evidence."),
q("What is ecological fallacy?",["Assuming group data applies to individuals","Assuming individual data applies to groups","Statistical error","Sampling error","Measurement error"],0,"Wrongly inferring individual-level relationships from group-level data."),
q("What is needed to rule out confounding?",["Larger sample","Statistical adjustment (e.g., multivariate analysis)","More variables","Different population","Longer study"],1,"Statistical methods control for confounders to isolate true effect.")];
ch.questions.push(...add);
const out=html.replace(m[1],JSON.stringify(subjects,null,2));
fs.writeFileSync('question-bank.html',out,'utf8');
console.log('Correlation: now '+ch.questions.length+' questions');
