/* আয়নভিত্তিক বিক্রিয়া ইঞ্জিন: ল্যাব টেবিল ও লবণ বিশ্লেষণের মূল হিসাব */
(function(root){
'use strict';
/* দ্রবীভূত কণা: [রং, যে ঘনমাত্রায় (M) সেই রং] */
const AQ={'H^+':0,'OH^-':0,'Li^+':0,'Na^+':0,'K^+':0,'NH4^+':0,'Mg^2+':0,'Ca^2+':0,'Sr^2+':0,'Ba^2+':0,'Al^3+':0,'Zn^2+':0,'Ag^+':0,'Pb^2+':0,'Hg^2+':0,'Cd^2+':0,'Sn^2+':0,'Sn^4+':0,'Bi^3+':0,
'Fe^2+':['#a9d6a0',.5],'Fe^3+':['#e0962e',.25],'Cu^2+':['#3b9be8',.45],'Ni^2+':['#4fb873',.5],'Co^2+':['#ea86a4',.45],'Mn^2+':['#fae3e8',1],'Cr^3+':['#3c7f73',.3],
'Cl^-':0,'Br^-':0,'I^-':0,'NO3^-':0,'NO2^-':0,'SO4^2-':0,'CO3^2-':0,'HCO3^-':0,'CH3COO^-':0,'S^2-':0,'SO3^2-':0,'S2O3^2-':0,'S4O6^2-':0,'PO4^3-':0,'C2O4^2-':0,'SCN^-':0,
'CrO4^2-':['#ffdd22',.08],'Cr2O7^2-':['#ff7d14',.08],'MnO4^-':['#8d1c93',.012],'MnO4^2-':['#17733a',.02],'[Fe(CN)6]^4-':['#f6f2b8',.3],'[Fe(CN)6]^3-':['#e8e04a',.1],
'[Cu(NH3)4]^2+':['#1b2f9e',.07],'[Ag(NH3)2]^+':0,'[Zn(NH3)4]^2+':0,'[Cd(NH3)4]^2+':0,'[Ni(NH3)6]^2+':['#5563cf',.15],'[Al(OH)4]^-':0,'[Zn(OH)4]^2-':0,'[Pb(OH)4]^2-':0,'[Cr(OH)6]^3-':['#2f8d3e',.15],'[Fe(SCN)]^2+':['#a30f14',.004],'[HgI4]^2-':['#fbf7d6',.2],'[CoCl4]^2-':['#1f4fd0',.08],
'CO2':0,'CH3COOH':0,'NH3':0,'H2O2':0,'H2S':0,'SO2':0,'H3PO4':0,'I2':['#a8560f',.015],'Br2':['#ee8a1f',.06],'Cl2':['#e4efa6',.08],'C2H5OH':0,'CH3CHO':0,'C6H12O6':0,'H2O':0};
/* কঠিন: [রং, রঙের নাম] */
const SD={'Mg':['#b9bfc6','রূপালি সাদা'],'Al':['#c6ccd2','রূপালি সাদা'],'Zn':['#9aa5b1','নীলাভ ধূসর'],'Fe':['#6d7278','ধূসর'],'Sn':['#c4c8cc','রূপালি সাদা'],'Pb':['#7d8791','নীলাভ ধূসর'],'Cu':['#b5562f','লালচে বাদামি'],'Ag':['#d3d6da','রূপালি'],'Ni':['#a9aca8','রূপালি'],'Na':['#cfd3d8','রূপালি সাদা'],'K':['#c9ccd2','রূপালি সাদা'],'Ca':['#b9bcc0','রূপালি ধূসর'],'S':['#f3e27a','হলুদ'],'MnO2':['#2b2422','কালচে বাদামি'],'I2(c)':['#3c3140','ধূসর কালো'],
'AgCl':['#f7f7f7','সাদা'],'AgBr':['#f4ecc0','হালকা হলুদ'],'AgI':['#f0dc5a','হলুদ'],'PbCl2':['#fbfbfb','সাদা'],'PbI2':['#ffd400','উজ্জ্বল হলুদ'],'PbBr2':['#fafafa','সাদা'],'BaSO4':['#ffffff','সাদা'],'PbSO4':['#fafafa','সাদা'],'CaSO4':['#fbfbfb','সাদা'],'SrSO4':['#fbfbfb','সাদা'],'CaCO3':['#fbfbfb','সাদা'],'BaCO3':['#fbfbfb','সাদা'],'SrCO3':['#fbfbfb','সাদা'],'MgCO3':['#fbfbfb','সাদা'],'ZnCO3':['#fbfbfb','সাদা'],'PbCO3':['#fbfbfb','সাদা'],'FeCO3':['#e3e6d8','সাদাটে'],'NiCO3':['#9fd0a0','হালকা সবুজ'],'CoCO3':['#d98aa6','গোলাপি'],'MnCO3':['#f6e4e6','হালকা গোলাপি'],'CdCO3':['#fbfbfb','সাদা'],'CuCO3':['#6fbfa3','নীলাভ সবুজ'],'Ag2CO3':['#f1edcf','হালকা হলুদ'],
'Mg(OH)2':['#fbfbfb','সাদা'],'Ca(OH)2':['#fbfbfb','সাদা'],'Al(OH)3':['#f4f7fa','সাদা জেলির মতো'],'Zn(OH)2':['#f7f9fb','সাদা জেলির মতো'],'Fe(OH)2':['#8fbf8a','হালকা সবুজ'],'Fe(OH)3':['#a24a1c','লালচে বাদামি'],'Cu(OH)2':['#7cc4ec','হালকা নীল'],'Ni(OH)2':['#8fd49a','সবুজ'],'Co(OH)2':['#6f8fd6','নীল (পরে গোলাপি)'],'Mn(OH)2':['#f1e6da','সাদাটে'],'Cr(OH)3':['#7f9f8c','ধূসর সবুজ'],'Pb(OH)2':['#fbfbfb','সাদা'],'Cd(OH)2':['#fbfbfb','সাদা'],'Sn(OH)2':['#fbfbfb','সাদা'],'Bi(OH)3':['#fbfbfb','সাদা'],'Ag2O':['#4a3528','গাঢ় বাদামি'],'HgO':['#e6b53a','হলুদ'],
'CuS':['#1d1b1d','কালো'],'PbS':['#232127','কালো'],'Ag2S':['#1e1c1c','কালো'],'HgS':['#1c1a1a','কালো'],'CdS':['#f7c514','হলুদ'],'ZnS':['#f7f7f3','সাদা'],'MnS':['#f0c3ae','মাংস বর্ণের'],'FeS':['#1f1d1c','কালো'],'NiS':['#201e1e','কালো'],'CoS':['#201e1e','কালো'],'SnS':['#5b3a22','বাদামি'],'Bi2S3':['#3a2418','কালচে বাদামি'],
'BaCrO4':['#f7e36a','হালকা হলুদ'],'PbCrO4':['#ffcf1a','হলুদ'],'Ag2CrO4':['#9c2f1f','ইটের মতো লাল'],'CaC2O4':['#fbfbfb','সাদা'],'BaC2O4':['#fbfbfb','সাদা'],'Ag3PO4':['#f3dc55','হলুদ'],'Ca3(PO4)2':['#fbfbfb','সাদা'],'Ba3(PO4)2':['#fbfbfb','সাদা'],'FePO4':['#f3ead2','হলদেটে সাদা'],'CuI':['#efe6da','সাদাটে'],'HgI2':['#e63312','টকটকে লাল'],'Fe4[Fe(CN)6]3':['#0d2a78','গাঢ় নীল'],'Fe3[Fe(CN)6]2':['#123089','গাঢ় নীল'],'Cu2[Fe(CN)6]':['#8c3a22','লালচে বাদামি'],'Zn2[Fe(CN)6]':['#f2f4f6','সাদা'],
'CuO':['#1f1c1c','কালো'],'ZnO':['#fbfbf4','সাদা (গরমে হলুদ)'],'CaO':['#f6f6f2','সাদা'],'MgO':['#fbfbfb','সাদা'],'PbO':['#eab83c','হলুদ'],'Fe2O3':['#9b3b1f','লালচে বাদামি'],'Cr2O3':['#3f7a3f','সবুজ'],'Cu2O':['#b23a1e','ইটের মতো লাল']};
/* দ্রবণীয় লবণ/পদার্থ: আয়ন, কঠিনের রং */
const SALT={NaCl:'Na^+ Cl^-',KCl:'K^+ Cl^-',LiCl:'Li^+ Cl^-',NH4Cl:'NH4^+ Cl^-',CaCl2:'Ca^2+ 2Cl^-',SrCl2:'Sr^2+ 2Cl^-',BaCl2:'Ba^2+ 2Cl^-',MgCl2:'Mg^2+ 2Cl^-',AlCl3:'Al^3+ 3Cl^-',ZnCl2:'Zn^2+ 2Cl^-',FeCl3:'Fe^3+ 3Cl^-',CuCl2:'Cu^2+ 2Cl^-',CoCl2:'Co^2+ 2Cl^-',NiCl2:'Ni^2+ 2Cl^-',MnCl2:'Mn^2+ 2Cl^-',CrCl3:'Cr^3+ 3Cl^-',HgCl2:'Hg^2+ 2Cl^-',SnCl2:'Sn^2+ 2Cl^-',NaBr:'Na^+ Br^-',KBr:'K^+ Br^-',KI:'K^+ I^-',NaI:'Na^+ I^-',
NaNO3:'Na^+ NO3^-',KNO3:'K^+ NO3^-',NH4NO3:'NH4^+ NO3^-',AgNO3:'Ag^+ NO3^-','Pb(NO3)2':'Pb^2+ 2NO3^-','Cu(NO3)2':'Cu^2+ 2NO3^-','Zn(NO3)2':'Zn^2+ 2NO3^-','Ca(NO3)2':'Ca^2+ 2NO3^-','Ba(NO3)2':'Ba^2+ 2NO3^-','Cd(NO3)2':'Cd^2+ 2NO3^-','Fe(NO3)3':'Fe^3+ 3NO3^-','Bi(NO3)3':'Bi^3+ 3NO3^-',NaNO2:'Na^+ NO2^-',
Na2SO4:'2Na^+ SO4^2-',K2SO4:'2K^+ SO4^2-','(NH4)2SO4':'2NH4^+ SO4^2-',MgSO4:'Mg^2+ SO4^2-',ZnSO4:'Zn^2+ SO4^2-',FeSO4:'Fe^2+ SO4^2-',CuSO4:'Cu^2+ SO4^2-',NiSO4:'Ni^2+ SO4^2-',MnSO4:'Mn^2+ SO4^2-','Al2(SO4)3':'2Al^3+ 3SO4^2-',
Na2CO3:'2Na^+ CO3^2-',K2CO3:'2K^+ CO3^2-',NaHCO3:'Na^+ HCO3^-',CH3COONa:'Na^+ CH3COO^-','(CH3COO)2Pb':'Pb^2+ 2CH3COO^-',Na2S:'2Na^+ S^2-',Na2SO3:'2Na^+ SO3^2-',Na2S2O3:'2Na^+ S2O3^2-',Na3PO4:'3Na^+ PO4^3-','(NH4)2C2O4':'2NH4^+ C2O4^2-',H2C2O4:'2H^+ C2O4^2-',KSCN:'K^+ SCN^-',K2CrO4:'2K^+ CrO4^2-',K2Cr2O7:'2K^+ Cr2O7^2-','(NH4)2Cr2O7':'2NH4^+ Cr2O7^2-',KMnO4:'K^+ MnO4^-','K4[Fe(CN)6]':'4K^+ [Fe(CN)6]^4-','K3[Fe(CN)6]':'3K^+ [Fe(CN)6]^3-',
NaOH:'Na^+ OH^-',KOH:'K^+ OH^-','Ba(OH)2':'Ba^2+ 2OH^-',HCl:'H^+ Cl^-',H2SO4:'2H^+ SO4^2-',HNO3:'H^+ NO3^-',CH3COOH:'CH3COOH',H3PO4:'H3PO4',NH3:'NH3',H2O2:'H2O2',H2S:'H2S',CO2:'CO2',Br2:'Br2',Cl2:'Cl2',C2H5OH:'C2H5OH',C6H12O6:'C6H12O6','CuSO4.5H2O':'Cu^2+ SO4^2- 5H2O','FeSO4.7H2O':'Fe^2+ SO4^2- 7H2O'};
const SCOL={CuSO4:'#eef1f3','CuSO4.5H2O':'#2f86e0','FeSO4.7H2O':'#a8d3a5',FeSO4:'#c9ddc4',FeCl3:'#5b3a1e',CuCl2:'#63a98a',CoCl2:'#d25f86',NiCl2:'#7cc27a',NiSO4:'#59b894',MnCl2:'#f2cfd6',MnSO4:'#f6dfe4',CrCl3:'#3e6e55','Cu(NO3)2':'#2f7fd8','Fe(NO3)3':'#c9b6d6',KMnO4:'#3a1442',K2Cr2O7:'#e8541a','(NH4)2Cr2O7':'#f0701e',K2CrO4:'#f6d21f','K4[Fe(CN)6]':'#f2e79a','K3[Fe(CN)6]':'#c2321c'};
/* অধঃক্ষেপ: ক্যাটায়ন অ্যানায়ন সংকেত Ksp */
const PPT=[['Ag^+','Cl^-','AgCl',1.8e-10],['Ag^+','Br^-','AgBr',5e-13],['Ag^+','I^-','AgI',8e-17],['Pb^2+','2Cl^-','PbCl2',1.7e-5],['Pb^2+','2Br^-','PbBr2',6.6e-6],['Pb^2+','2I^-','PbI2',7e-9],['Hg^2+','2I^-','HgI2',2e-28],
['Ba^2+','SO4^2-','BaSO4',1e-10],['Pb^2+','SO4^2-','PbSO4',1.8e-8],['Sr^2+','SO4^2-','SrSO4',3e-7],['Ca^2+','SO4^2-','CaSO4',5e-5],
['2Ag^+','S^2-','Ag2S',6e-50],['Pb^2+','S^2-','PbS',3e-28],['Cu^2+','S^2-','CuS',6e-37],['Hg^2+','S^2-','HgS',2e-53],['Cd^2+','S^2-','CdS',8e-27],['Sn^2+','S^2-','SnS',1e-26],['2Bi^3+','3S^2-','Bi2S3',1e-97],['Zn^2+','S^2-','ZnS',2e-24],['Mn^2+','S^2-','MnS',3e-13],['Fe^2+','S^2-','FeS',6e-18],['Ni^2+','S^2-','NiS',3e-19],['Co^2+','S^2-','CoS',4e-21],
['Fe^3+','3OH^-','Fe(OH)3',3e-39],['Al^3+','3OH^-','Al(OH)3',1e-33],['Cr^3+','3OH^-','Cr(OH)3',6e-31],['Bi^3+','3OH^-','Bi(OH)3',4e-31],['Sn^2+','2OH^-','Sn(OH)2',5e-27],['Cu^2+','2OH^-','Cu(OH)2',2e-20],['Zn^2+','2OH^-','Zn(OH)2',3e-17],['Fe^2+','2OH^-','Fe(OH)2',8e-16],['Pb^2+','2OH^-','Pb(OH)2',1e-15],['Ni^2+','2OH^-','Ni(OH)2',2e-15],['Co^2+','2OH^-','Co(OH)2',2e-15],['Cd^2+','2OH^-','Cd(OH)2',7e-15],['Mn^2+','2OH^-','Mn(OH)2',2e-13],['Mg^2+','2OH^-','Mg(OH)2',1.8e-11],['Ca^2+','2OH^-','Ca(OH)2',4e-5],
['Ca^2+','CO3^2-','CaCO3',3e-9],['Ba^2+','CO3^2-','BaCO3',3e-9],['Sr^2+','CO3^2-','SrCO3',6e-10],['Mg^2+','CO3^2-','MgCO3',7e-6],['Zn^2+','CO3^2-','ZnCO3',1e-10],['Pb^2+','CO3^2-','PbCO3',7e-14],['Fe^2+','CO3^2-','FeCO3',3e-11],['Ni^2+','CO3^2-','NiCO3',1e-7],['Co^2+','CO3^2-','CoCO3',1e-10],['Mn^2+','CO3^2-','MnCO3',2e-11],['Cd^2+','CO3^2-','CdCO3',1e-12],['Cu^2+','CO3^2-','CuCO3',1e-10],['2Ag^+','CO3^2-','Ag2CO3',8e-12],
['Ba^2+','CrO4^2-','BaCrO4',1e-10],['Pb^2+','CrO4^2-','PbCrO4',3e-13],['2Ag^+','CrO4^2-','Ag2CrO4',1e-12],['Ca^2+','C2O4^2-','CaC2O4',2e-9],['Ba^2+','C2O4^2-','BaC2O4',1.6e-7],['3Ag^+','PO4^3-','Ag3PO4',9e-17],['3Ca^2+','2PO4^3-','Ca3(PO4)2',2e-33],['3Ba^2+','2PO4^3-','Ba3(PO4)2',3e-23],['Fe^3+','PO4^3-','FePO4',1e-22],
['4Fe^3+','3[Fe(CN)6]^4-','Fe4[Fe(CN)6]3',1e-180],['3Fe^2+','2[Fe(CN)6]^3-','Fe3[Fe(CN)6]2',1e-40],['2Cu^2+','[Fe(CN)6]^4-','Cu2[Fe(CN)6]',1e-16],['2Zn^2+','[Fe(CN)6]^4-','Zn2[Fe(CN)6]',4e-16]];
/* id | সমীকরণ | শর্ত | গতি(1/s) | ΔH kJ | যা দেখা যায় */
const RULES=`
nt|H^+ + OH^- -> H2O||60|-57|প্রশমন বিক্রিয়া: এসিডের H⁺ আর ক্ষারের OH⁻ মিলে পানি হয়, দ্রবণ গরম হয়।
ac1|CH3COO^- + H^+ -> CH3COOH||60|0|
ac2|CH3COOH + OH^- -> CH3COO^- + H2O||60|-55|দুর্বল এসিড ও ক্ষারের প্রশমন, দ্রবণ সামান্য গরম হয়।
am1|NH3 + H^+ -> NH4^+||60|-52|অ্যামোনিয়া এসিডের সাথে মিলে অ্যামোনিয়াম লবণ হয়।
am2|NH4^+ + OH^- -> NH3 + H2O||30|4|অ্যামোনিয়ার ঝাঁঝালো গন্ধ পাওয়া যায়।
am3|NH3 -> NH3(g)|hot|.5|0|ঝাঁঝালো গন্ধের অ্যামোনিয়া গ্যাস বের হয়; ভেজা লাল লিটমাস নীল হয়।
cb1|HCO3^- + OH^- -> CO3^2- + H2O||60|0|
cb2|CO3^2- + H^+ -> HCO3^-||60|0|
cb3|HCO3^- + H^+ -> CO2(g) + H2O||4|0|বুদবুদ করে বর্ণহীন CO₂ বের হয়; চুনের পানি ঘোলা করে।
co1a|CO2 + 2OH^- -> CO3^2- + H2O||12|0|
co1b|CO2 + CO3^2- + H2O -> 2HCO3^-||1.5|0|
co1c|CaCO3(s) + CO2 + H2O -> Ca^2+ + 2HCO3^-|neut|.8|0|অতিরিক্ত CO₂-এ ঘোলা ভাব কেটে দ্রবণ আবার স্বচ্ছ হয়: Ca(HCO₃)₂ দ্রবণীয়।
co1d|Ca^2+ + 2HCO3^- -> CaCO3(s) + CO2(g) + H2O|hot|.35|0|ফোটালে সাদা CaCO₃ পড়ে: অস্থায়ী খরতা দূর হয়।
cb4|HCO3^- + CH3COOH -> CH3COO^- + CO2(g) + H2O||3|0|বুদবুদ করে CO₂ বের হয়, ভিনেগার ও সোডার পরিচিত ফেনা।
sl1|S^2- + 2H^+ -> H2S||30|0|
sl2|H2S -> H2S(g)|hot|.15|0|পচা ডিমের গন্ধের H₂S গ্যাস বের হয়।
sl3|H2S + 2OH^- -> S^2- + 2H2O||30|0|
sf1|SO3^2- + 2H^+ -> SO2(g) + H2O||3|0|পোড়া সালফারের মতো ঝাঁঝালো SO₂ গ্যাস বের হয়।
ts1|S2O3^2- + 2H^+ -> S(s) + SO2(g) + H2O||.12|0|দ্রবণ ধীরে হলদেটে ঘোলা হয় (সালফার জমে), সাথে SO₂-এর গন্ধ।
no1|2NO2^- + 2H^+ -> NO(g) + NO2(g) + H2O||1.5|0|বাদামি রঙের NO₂ গ্যাস বের হয়।
ph1|PO4^3- + 3H^+ -> H3PO4||30|0|
ph2|H3PO4 + 3OH^- -> PO4^3- + 3H2O||60|-150|এসিড-ক্ষার প্রশমন হয়।
cr1|2CrO4^2- + 2H^+ -> Cr2O7^2- + H2O||12|0|হলুদ ক্রোমেট এসিডে কমলা ডাইক্রোমেট হয়।
cr2|Cr2O7^2- + 2OH^- -> 2CrO4^2- + H2O||12|0|কমলা ডাইক্রোমেট ক্ষারে হলুদ ক্রোমেট হয়।
al3|2Al^3+ + 3CO3^2- + 3H2O -> 2Al(OH)3(s) + 3CO2(g)||6|0|সাদা জেলির মতো অধঃক্ষেপ পড়ে আর CO₂-এর বুদবুদ ওঠে।
fe3c|2Fe^3+ + 3CO3^2- + 3H2O -> 2Fe(OH)3(s) + 3CO2(g)||6|0|লালচে বাদামি অধঃক্ষেপ পড়ে আর CO₂-এর বুদবুদ ওঠে।
cr3c|2Cr^3+ + 3CO3^2- + 3H2O -> 2Cr(OH)3(s) + 3CO2(g)||6|0|ধূসর সবুজ অধঃক্ষেপ পড়ে আর CO₂-এর বুদবুদ ওঠে।
ag2o|2Ag^+ + 2OH^- -> Ag2O(s) + H2O||12|0|গাঢ় বাদামি Ag₂O অধঃক্ষেপ পড়ে।
hgo|Hg^2+ + 2OH^- -> HgO(s) + H2O||12|0|হলুদ HgO অধঃক্ষেপ পড়ে।
az1|Al(OH)3(s) + OH^- -> [Al(OH)4]^-||.8|0|সাদা অধঃক্ষেপ অতিরিক্ত ক্ষারে দ্রবীভূত হয়: Al(OH)₃ উভধর্মী।
az2|Zn(OH)2(s) + 2OH^- -> [Zn(OH)4]^2-||.8|0|সাদা অধঃক্ষেপ অতিরিক্ত ক্ষারে দ্রবীভূত হয়: Zn(OH)₂ উভধর্মী।
az3|Pb(OH)2(s) + 2OH^- -> [Pb(OH)4]^2-||.6|0|সাদা অধঃক্ষেপ অতিরিক্ত ক্ষারে দ্রবীভূত হয়।
az4|Cr(OH)3(s) + 3OH^- -> [Cr(OH)6]^3-||.5|0|ধূসর সবুজ অধঃক্ষেপ অতিরিক্ত ক্ষারে গাঢ় সবুজ দ্রবণ দেয়।
bz1|[Al(OH)4]^- + H^+ -> Al(OH)3(s) + H2O||12|0|এসিড দিলে সাদা অধঃক্ষেপ আবার ফিরে আসে।
bz2|[Zn(OH)4]^2- + 2H^+ -> Zn(OH)2(s) + 2H2O||12|0|এসিড দিলে সাদা অধঃক্ষেপ আবার ফিরে আসে।
bz3|[Pb(OH)4]^2- + 2H^+ -> Pb(OH)2(s) + 2H2O||12|0|এসিড দিলে সাদা অধঃক্ষেপ আবার ফিরে আসে।
bz4|[Cr(OH)6]^3- + 3H^+ -> Cr(OH)3(s) + 3H2O||12|0|এসিড দিলে ধূসর সবুজ অধঃক্ষেপ ফিরে আসে।
cx1|Cu(OH)2(s) + 4NH3 -> [Cu(NH3)4]^2+ + 2OH^-|nh3|.9|0|হালকা নীল অধঃক্ষেপ অতিরিক্ত অ্যামোনিয়ায় গলে গাঢ় নীল দ্রবণ হয়।
cx2|AgCl(s) + 2NH3 -> [Ag(NH3)2]^+ + Cl^-||.8|0|সাদা অধঃক্ষেপ অ্যামোনিয়ায় দ্রবীভূত হয়।
cx3|Zn(OH)2(s) + 4NH3 -> [Zn(NH3)4]^2+ + 2OH^-|nh3|.6|0|সাদা অধঃক্ষেপ অতিরিক্ত অ্যামোনিয়ায় দ্রবীভূত হয়।
cx4|Ni(OH)2(s) + 6NH3 -> [Ni(NH3)6]^2+ + 2OH^-|nh3|.6|0|সবুজ অধঃক্ষেপ অতিরিক্ত অ্যামোনিয়ায় নীল দ্রবণ দেয়।
cx5|Cd(OH)2(s) + 4NH3 -> [Cd(NH3)4]^2+ + 2OH^-|nh3|.6|0|সাদা অধঃক্ষেপ অতিরিক্ত অ্যামোনিয়ায় দ্রবীভূত হয়।
cx6|Ag2O(s) + 4NH3 + H2O -> 2[Ag(NH3)2]^+ + 2OH^-||.8|0|বাদামি অধঃক্ষেপ গলে বর্ণহীন টলেন বিকারক তৈরি হয়।
dx1|[Cu(NH3)4]^2+ + 4H^+ -> Cu^2+ + 4NH4^+||12|0|এসিডে গাঢ় নীল জটিল ভেঙে হালকা নীল হয়।
dx2|[Ag(NH3)2]^+ + 2H^+ + Cl^- -> AgCl(s) + 2NH4^+||12|0|এসিডে জটিল ভেঙে সাদা AgCl ফিরে আসে।
dx3|[Zn(NH3)4]^2+ + 4H^+ -> Zn^2+ + 4NH4^+||12|0|
dx4|[Ni(NH3)6]^2+ + 6H^+ -> Ni^2+ + 6NH4^+||12|0|নীল জটিল ভেঙে সবুজ দ্রবণ হয়।
dx5|[Cd(NH3)4]^2+ + 4H^+ -> Cd^2+ + 4NH4^+||12|0|
dx6|[Ag(NH3)2]^+ + 2H^+ -> Ag^+ + 2NH4^+||4|0|
hg1|HgI2(s) + 2I^- -> [HgI4]^2-||.9|0|লাল অধঃক্ষেপ অতিরিক্ত KI-তে দ্রবীভূত হয়ে প্রায় বর্ণহীন হয়।
sc1|Fe^3+ + SCN^- -> [Fe(SCN)]^2+||20|0|রক্তের মতো গাঢ় লাল দ্রবণ হয়: Fe³⁺ শনাক্তকারী পরীক্ষা।
sc2|[Fe(SCN)]^2+ + 3OH^- -> Fe(OH)3(s) + SCN^-||12|0|ক্ষারে লাল রং চলে যায়, লালচে বাদামি অধঃক্ষেপ পড়ে।
co1|Co^2+ + 4Cl^- -> [CoCl4]^2-|hot|.8|0|গরমে গোলাপি দ্রবণ নীল হয় (সাম্যাবস্থা ডানে সরে)।
co2|[CoCl4]^2- -> Co^2+ + 4Cl^-|cool|.8|0|ঠান্ডায় নীল দ্রবণ আবার গোলাপি হয়।
cu1|2Cu^2+ + 4I^- -> 2CuI(s) + I2||9|0|সাদাটে CuI অধঃক্ষেপ পড়ে, আয়োডিনে দ্রবণ বাদামি হয়।
fi1|2Fe^3+ + 2I^- -> 2Fe^2+ + I2||3|0|আয়োডিন মুক্ত হয়ে দ্রবণ বাদামি হয়।
ih1|I2 + 2S2O3^2- -> 2I^- + S4O6^2-||30|0|আয়োডিনের বাদামি রং চলে যায়।
hl1|Cl2 + 2Br^- -> 2Cl^- + Br2||12|0|ব্রোমিন মুক্ত হয়ে দ্রবণ কমলা হয়।
hl2|Cl2 + 2I^- -> 2Cl^- + I2||12|0|আয়োডিন মুক্ত হয়ে দ্রবণ বাদামি হয়।
hl3|Br2 + 2I^- -> 2Br^- + I2||12|0|আয়োডিন মুক্ত হয়ে দ্রবণ বাদামি হয়।
hl4|Cl2 + 2Fe^2+ -> 2Cl^- + 2Fe^3+||9|0|হালকা সবুজ Fe²⁺ জারিত হয়ে হলদে বাদামি Fe³⁺ হয়।
sn1|2Fe^3+ + Sn^2+ -> 2Fe^2+ + Sn^4+||9|0|হলদে বাদামি রং চলে যায়: Fe³⁺ বিজারিত হয়।
mn1|MnO4^- + 5Fe^2+ + 8H^+ -> Mn^2+ + 5Fe^3+ + 4H2O||20|-120|বেগুনি রং সাথে সাথে চলে যায়: Fe²⁺ জারিত হয়ে Fe³⁺ হয়।
mn2|2MnO4^- + 5C2O4^2- + 16H^+ -> 2Mn^2+ + 10CO2(g) + 8H2O|warm|1|-100|বেগুনি রং চলে যায় আর CO₂-এর বুদবুদ ওঠে।
mn2c|2MnO4^- + 5C2O4^2- + 16H^+ -> 2Mn^2+ + 10CO2(g) + 8H2O||.03|0|ঠান্ডায় খুব ধীরে বেগুনি রং ফিকে হয়; ৬০-৭০°C-তে দ্রুত হয়।
mn3|2MnO4^- + 5H2O2 + 6H^+ -> 2Mn^2+ + 5O2(g) + 8H2O||6|-80|বেগুনি রং চলে যায় আর O₂-এর বুদবুদ ওঠে।
mn4|2MnO4^- + 10I^- + 16H^+ -> 2Mn^2+ + 5I2 + 8H2O||12|0|বেগুনি রং গিয়ে আয়োডিনের বাদামি রং আসে।
mn5|2MnO4^- + 5SO3^2- + 6H^+ -> 2Mn^2+ + 5SO4^2- + 3H2O||20|0|বেগুনি রং চলে যায়।
mn6|2MnO4^- + 3SO3^2- + H2O -> 2MnO2(s) + 3SO4^2- + 2OH^-|neut|4|0|বেগুনি রং গিয়ে বাদামি MnO₂ অধঃক্ষেপ পড়ে।
mn7|2MnO4^- + 5NO2^- + 6H^+ -> 2Mn^2+ + 5NO3^- + 3H2O||20|0|বেগুনি রং চলে যায়।
mn8|2MnO4^- + 5H2S + 6H^+ -> 2Mn^2+ + 5S(s) + 8H2O||12|0|বেগুনি রং চলে যায়, হলদেটে সালফার জমে।
cr4|Cr2O7^2- + 6Fe^2+ + 14H^+ -> 2Cr^3+ + 6Fe^3+ + 7H2O||20|0|কমলা রং সবুজ হয়: ডাইক্রোমেট বিজারিত হয়ে Cr³⁺ হয়।
cr5|Cr2O7^2- + 6I^- + 14H^+ -> 2Cr^3+ + 3I2 + 7H2O||4|0|আয়োডিনে দ্রবণ গাঢ় বাদামি হয়।
cr6|Cr2O7^2- + 3SO3^2- + 8H^+ -> 2Cr^3+ + 3SO4^2- + 4H2O||20|0|কমলা দ্রবণ সবুজ হয়।
cr7|Cr2O7^2- + 3C2H5OH + 8H^+ -> 2Cr^3+ + 3CH3CHO + 7H2O|warm|.6|0|কমলা দ্রবণ সবুজ হয়: ইথানল জারিত হয়ে ইথান্যাল হয়।
cr8|Cr2O7^2- + 3H2S + 8H^+ -> 2Cr^3+ + 3S(s) + 7H2O||12|0|কমলা দ্রবণ সবুজ হয়, হলদেটে সালফার জমে।
hx1|2H2O2 -> 2H2O + O2(g)|MnO2(s)|.5|-196|MnO₂ প্রভাবকে দ্রুত O₂-এর বুদবুদ ওঠে; শিখাহীন জ্বলন্ত কাঠি দপ করে জ্বলে।
hx2|H2O2 + 2I^- + 2H^+ -> I2 + 2H2O||.5|0|ধীরে আয়োডিনের বাদামি রং আসে।
fo1|4Fe(OH)2(s) + O2(g) + 2H2O -> 4Fe(OH)3(s)|air|.03|0|বাতাসে সবুজ Fe(OH)₂ ধীরে বাদামি Fe(OH)₃ হয়।
mo1|2Mn(OH)2(s) + O2(g) -> 2MnO2(s) + 2H2O|air|.03|0|বাতাসে সাদাটে অধঃক্ষেপ ধীরে বাদামি হয়।
wt1|2Na(s) + 2H2O -> 2Na^+ + 2OH^- + H2(g)||.9|-368|সোডিয়াম পানিতে ভেসে গোলক হয়ে ছোটাছুটি করে, H₂ বের হয়।
wt2|2K(s) + 2H2O -> 2K^+ + 2OH^- + H2(g)||2|-393|পটাশিয়াম খুব তীব্রভাবে বিক্রিয়া করে, লাইলাক শিখা দেখা যায়।
wt3|Ca(s) + 2H2O -> Ca^2+ + 2OH^- + H2(g)||.35|-414|মাঝারি গতিতে H₂-এর বুদবুদ ওঠে, পানি ঘোলা হয়।
wt4|CaO(s) + H2O -> Ca(OH)2(s)||.5|-64|চুন পানিতে ফুলে ওঠে, প্রচুর তাপ হয়।
wt5|Mg(s) + 2H2O -> Mg(OH)2(s) + H2(g)|hot|.05|-350|গরম পানিতে ম্যাগনেসিয়াম ধীরে বিক্রিয়া করে।
cn1|Cu(s) + 4H^+ + 2NO3^- -> Cu^2+ + 2NO2(g) + 2H2O|conc|.5|-100|ঘন বাদামি NO₂ গ্যাস বের হয়, দ্রবণ সবুজাভ নীল হয়।
cn2|3Cu(s) + 8H^+ + 2NO3^- -> 3Cu^2+ + 2NO(g) + 4H2O|dil|.08|-100|ধীরে বর্ণহীন NO বের হয়, বাতাসে এসে বাদামি হয়; দ্রবণ নীল হয়।
cn3|3Ag(s) + 4H^+ + NO3^- -> 3Ag^+ + NO(g) + 2H2O||.06|0|সিলভার ধীরে দ্রবীভূত হয়।
cn4|3Zn(s) + 8H^+ + 2NO3^- -> 3Zn^2+ + 2NO(g) + 4H2O||.25|-300|জিংক দ্রবীভূত হয়, NO গ্যাস বাতাসে বাদামি হয়।
cn5|Fe(s) + 4H^+ + NO3^- -> Fe^3+ + NO(g) + 2H2O|dil|.15|-150|লোহা দ্রবীভূত হয়ে হলদে বাদামি দ্রবণ দেয়।
cn6|3Mg(s) + 8H^+ + 2NO3^- -> 3Mg^2+ + 2NO(g) + 4H2O||.6|-600|ম্যাগনেসিয়াম দ্রুত দ্রবীভূত হয়।
cn7|3Pb(s) + 8H^+ + 2NO3^- -> 3Pb^2+ + 2NO(g) + 4H2O||.1|0|লেড ধীরে দ্রবীভূত হয়।
cs1|Cu(s) + 4H^+ + SO4^2- -> Cu^2+ + SO2(g) + 2H2O|conc hot|.3|0|গরম গাঢ় H₂SO₄-এ কপার বিক্রিয়া করে, ঝাঁঝালো SO₂ বের হয়।
mh1|MnO2(s) + 4H^+ + 2Cl^- -> Mn^2+ + Cl2(g) + 2H2O|conc hot|.3|0|সবুজাভ হলুদ ক্লোরিন গ্যাস বের হয়।
mh2|2MnO4^- + 16H^+ + 10Cl^- -> 2Mn^2+ + 5Cl2(g) + 8H2O|conc|1|0|সবুজাভ হলুদ ক্লোরিন গ্যাস বের হয়।
ab1|2Al(s) + 2OH^- + 6H2O -> 2[Al(OH)4]^- + 3H2(g)||.25|-800|অ্যালুমিনিয়াম ক্ষারে দ্রবীভূত হয়, H₂-এর বুদবুদ ওঠে।
ab2|Zn(s) + 2OH^- + 2H2O -> [Zn(OH)4]^2- + H2(g)|hot|.08|0|গরম ক্ষারে জিংক ধীরে দ্রবীভূত হয়।
gx1|2Cu^2+ + C6H12O6 + 5OH^- -> Cu2O(s) + C6H11O7^- + 3H2O|hot|.5|0|গরমে নীল দ্রবণ থেকে ইটের মতো লাল Cu₂O পড়ে (ফেহলিং/বেনেডিক্ট পরীক্ষার মূল কথা)।
gx3|2Cu(OH)2(s) + C6H12O6 + OH^- -> Cu2O(s) + C6H11O7^- + 3H2O|hot|.5|0|গরমে নীল অধঃক্ষেপ ইটের মতো লাল Cu₂O হয়।
gx2|2[Ag(NH3)2]^+ + C6H12O6 + 3OH^- -> 2Ag(m) + C6H11O7^- + 4NH3 + 2H2O|warm|.4|0|টেস্টটিউবের গায়ে চকচকে রুপার আয়না তৈরি হয় (টলেন পরীক্ষা)।
lc1|Ca(OH)2(s) + CO2(g) -> CaCO3(s) + H2O|never|1|0|
`.trim().split('\n').map(l=>{const [id,eq,cond,k,dh,obs]=l.split('|');return{id,eq,cond:cond.split(' ').filter(Boolean),k:+k,dh:+dh,obs}});
AQ['C6H11O7^-']=0;SD['Ag(m)']=['#cfd4da','রুপার আয়না'];
/* শুকনো তাপ */
const DRY=`
CuCO3|CuCO3 -> CuO + CO2(g)|200|সবুজ গুঁড়া কালো CuO হয়, CO₂ বের হয়।
CaCO3|CaCO3 -> CaO + CO2(g)|825|খুব বেশি তাপে সাদা CaCO₃ ভেঙে CaO ও CO₂ হয়; রং বদলায় না।
ZnCO3|ZnCO3 -> ZnO + CO2(g)|300|সাদা গুঁড়া গরমে হলুদ, ঠান্ডায় আবার সাদা হয়।
PbCO3|PbCO3 -> PbO + CO2(g)|315|সাদা গুঁড়া হলুদ PbO হয়।
MgCO3|MgCO3 -> MgO + CO2(g)|350|সাদা গুঁড়া সাদাই থাকে, CO₂ বের হয়।
NaHCO3|2NaHCO3 -> Na2CO3 + H2O(g) + CO2(g)|110|নলের ঠান্ডা অংশে পানি জমে, CO₂ বের হয়।
Cu(NO3)2|2Cu(NO3)2 -> 2CuO + 4NO2(g) + O2(g)|180|নীল কঠিন কালো হয়, বাদামি NO₂ বের হয়।
Pb(NO3)2|2Pb(NO3)2 -> 2PbO + 4NO2(g) + O2(g)|400|পটপট শব্দে ভেঙে হলুদ PbO হয়, বাদামি NO₂ বের হয়।
Zn(NO3)2|2Zn(NO3)2 -> 2ZnO + 4NO2(g) + O2(g)|300|বাদামি NO₂ বের হয়, গরম অবস্থায় হলুদ ZnO থাকে।
CuSO4.5H2O|CuSO4.5H2O -> CuSO4 + 5H2O(g)|150|নীল কেলাস সাদা গুঁড়া হয়; পানি দিলে আবার নীল হবে।
FeSO4|2FeSO4 -> Fe2O3 + SO2(g) + SO3(g)|480|লালচে বাদামি Fe₂O₃ থাকে, ঝাঁঝালো গ্যাস বের হয়।
FeSO4.7H2O|FeSO4.7H2O -> FeSO4 + 7H2O(g)|150|হালকা সবুজ কেলাস পানি হারিয়ে সাদাটে হয়।
NH4Cl|NH4Cl -> NH3(g) + HCl(g)|338|সাদা ধোঁয়া হয়ে উবে যায়, ওপরের ঠান্ডা অংশে আবার জমে (ঊর্ধ্বপাতন)।
(NH4)2Cr2O7|(NH4)2Cr2O7 -> Cr2O3 + N2(g) + 4H2O(g)|180|কমলা কেলাস স্ফুলিঙ্গসহ ফুলে সবুজ গুঁড়া হয়, আগ্নেয়গিরির মতো।
KMnO4|2KMnO4 -> K2MnO4 + MnO2 + O2(g)|240|পটপট শব্দে ভেঙে O₂ দেয়।
Cu(OH)2|Cu(OH)2 -> CuO + H2O(g)|80|নীল অধঃক্ষেপ গরমে কালো CuO হয়।
Ag2O|2Ag2O -> 4Ag + O2(g)|280|বাদামি গুঁড়া থেকে রূপালি সিলভার পাওয়া যায়।
Fe(OH)3|2Fe(OH)3 -> Fe2O3 + 3H2O(g)|300|লালচে বাদামি Fe₂O₃ থাকে।`.trim().split('\n').map(l=>{const [f,eq,t,obs]=l.split('|');return{f,eq,t:+t,obs}});
SCOL.K2MnO4='#175c33';SCOL.Na2CO3='#fbfbfb';
/* ---- পার্সার ---- */
const term=s=>{const m=s.trim().match(/^(\d*)(.+)$/);return[m[2],+(m[1]||1)]};
const side=s=>s.split(' + ').map(term);
const parseEq=eq=>{const [a,b]=eq.split(' -> ');return{l:side(a),r:side(b)}};
function atoms(f){let q=0;f=f.replace(/\((s|g|m|c)\)$/,'');const cm=f.match(/\^(\d*)([+-])$/);if(cm){q=(+(cm[1]||1))*(cm[2]==='+'?1:-1);f=f.slice(0,cm.index)}const T={};f.split('.').forEach(p=>{const m=p.match(/^(\d*)(.*)$/);let i=0;const s=m[2];const rec=()=>{const o={};while(i<s.length&&s[i]!==')'&&s[i]!==']'){let u;if(s[i]==='('||s[i]==='['){i++;u=rec();i++}else{const e=s.slice(i).match(/^[A-Z][a-z]?/);if(!e)throw Error('parse '+f);i+=e[0].length;u={[e[0]]:1}}const n=s.slice(i).match(/^\d+/);let k=1;if(n){k=+n[0];i+=n[0].length}for(const a in u)o[a]=(o[a]||0)+u[a]*k}return o};const o=rec();for(const a in o)T[a]=(T[a]||0)+o[a]*(+(m[1]||1))});return{a:T,q}}
const charge=f=>atoms(f).q;
/* ---- সব নিয়ম এক তালিকায় ---- */
const REACT=[];
const mk=(id,eq,cond,k,dh,obs,ksp)=>{const p=parseEq(eq);REACT.push({id,eq,cond:cond||[],k,dh:dh||0,obs,ksp,l:p.l,r:p.r})};
const early=['nt','ac1','ac2','am1','cb1','cb2','sl1','sl3','ph1','ph2','sc1','cr1','cr2'];
RULES.filter(r=>early.includes(r.id)).forEach(r=>mk(r.id,r.eq,r.cond,r.k,r.dh,r.obs));
RULES.filter(r=>/^(al3|fe3c|cr3c|mn|cr[4-8]|cu1|sn1|hl|ih1|gx)/.test(r.id)).forEach(r=>mk(r.id,r.eq,r.cond,r.k,r.dh,r.obs));
const noCO3=['Al^3+','Fe^3+','Cr^3+'];
PPT.forEach(([a,b,s,k])=>{if(noCO3.includes(a.replace(/^\d/,''))&&/CO3/.test(b))return;mk('p:'+s,`${a} + ${b} -> ${s}(s)`,[],14,0,`${SD[s][1]} ${s} অধঃক্ষেপ পড়ে।`,k)});
/* অ্যামোনিয়া দ্রবণে হাইড্রক্সাইড */
PPT.filter(p=>/OH\^-$/.test(p[1])&&!/^(Ca|Mg)/.test(p[2])).forEach(([a,b,s])=>{const n=+b[0];mk('n:'+s,`${a} + ${n}NH3 + ${n}H2O -> ${s}(s) + ${n}NH4^+`,['nomplx'],9,0,`অ্যামোনিয়ায় ${SD[s][1]} ${s} অধঃক্ষেপ পড়ে।`)});
mk('n:Ag2O','2Ag^+ + 2NH3 + H2O -> Ag2O(s) + 2NH4^+',['nomplx'],9,0,'অ্যামোনিয়ায় বাদামি Ag2O অধঃক্ষেপ পড়ে।');
/* H2S গ্যাস দিলে সালফাইড */
PPT.filter(p=>/S\^2-$/.test(p[1])).forEach(([a,b,s])=>{const n=b[0]==='3'?3:1;const strong=/^(Ag2S|PbS|CuS|HgS|CdS|SnS|Bi2S3)$/.test(s);mk('h:'+s,`${a} + ${n>1?n:''}H2S -> ${s}(s) + ${2*n}H^+`,strong?[]:['basic'],9,0,`${SD[s][1]} ${s} অধঃক্ষেপ পড়ে।`)});
/* এসিডে দ্রবণ */
PPT.forEach(([a,b,s])=>{const [cat,x]=term(a),[an,y]=term(b);
 if(an==='OH^-')mk('d:'+s,`${s}(s) + ${y}H^+ -> ${cat} + ${y}H2O`,[],3,-40,`এসিডে ${s} দ্রবীভূত হয়।`);
 if(an==='CO3^2-'){mk('d:'+s,`${s}(s) + 2H^+ -> ${x>1?x:''}${cat} + CO2(g) + H2O`,[],1.2,-15,`এসিডে ${s} বুদবুদসহ দ্রবীভূত হয়, CO₂ বের হয়।`);mk('da:'+s,`${s}(s) + 2CH3COOH -> ${x>1?x:''}${cat} + 2CH3COO^- + CO2(g) + H2O`,[],.3,0,`ভিনেগারে ${s} ধীরে বুদবুদসহ দ্রবীভূত হয়।`)}
 if(/^(ZnS|MnS|FeS)$/.test(s))mk('d:'+s,`${s}(s) + 2H^+ -> ${cat} + H2S(g)`,[],.6,0,'এসিডে দ্রবীভূত হয়ে পচা ডিমের গন্ধের H₂S দেয়।');
 if(s==='BaCrO4')mk('d:'+s,'2BaCrO4(s) + 2H^+ -> 2Ba^2+ + Cr2O7^2- + H2O',[],.5,0,'শক্তিশালী এসিডে হলুদ অধঃক্ষেপ দ্রবীভূত হয়।');
 if(s==='CaC2O4')mk('d:'+s,'CaC2O4(s) + 2H^+ -> Ca^2+ + H2C2O4',[],.5,0,'লঘু HCl-এ দ্রবীভূত হয়।')});
AQ.H2C2O4=0;
[['CuO','Cu^2+',2,'কালো CuO গলে নীল দ্রবণ হয়।',.35],['ZnO','Zn^2+',2,'সাদা ZnO এসিডে দ্রবীভূত হয়।',.6],['CaO','Ca^2+',2,'CaO এসিডে দ্রবীভূত হয়, তাপ হয়।',1],['MgO','Mg^2+',2,'MgO এসিডে দ্রবীভূত হয়।',.6],['PbO','Pb^2+',2,'PbO এসিডে দ্রবীভূত হয়।',.4]].forEach(([s,c,n,o,k])=>mk('d:'+s,`${s}(s) + 2H^+ -> ${c} + H2O`,[],k,-60,o));
mk('d:Fe2O3','Fe2O3(s) + 6H^+ -> 2Fe^3+ + 3H2O',[],.12,-60,'মরিচা রঙের Fe₂O₃ ধীরে গলে হলদে বাদামি দ্রবণ দেয়।');
mk('d:Ag2O','Ag2O(s) + 2H^+ -> 2Ag^+ + H2O',[],1,0,'বাদামি Ag₂O এসিডে দ্রবীভূত হয়।');mk('d:HgO','HgO(s) + 2H^+ -> Hg^2+ + H2O',[],1,0,'HgO এসিডে দ্রবীভূত হয়।');
RULES.filter(r=>!REACT.some(x=>x.id===r.id)&&r.id!=='lc1').forEach(r=>mk(r.id,r.eq,r.cond,r.k,r.dh,r.obs));
/* ধাতু ও এসিড, ধাতু প্রতিস্থাপন */
const MET=[['Mg',2,-2.37,2.2],['Al',3,-1.66,.35],['Zn',2,-.76,.5],['Fe',2,-.44,.16],['Ni',2,-.25,.03],['Sn',2,-.14,.04],['Pb',2,-.13,0],['Cu',2,.34,0],['Ag',1,.80,0]];
const ion=(m,n)=>`${m}^${n>1?n:''}+`;const gcd=(a,b)=>b?gcd(b,a%b):a;const c1=n=>n>1?n:'';
MET.forEach(([m,n,,k])=>{if(k)mk('a:'+m,n===2?`${m}(s) + 2H^+ -> ${ion(m,2)} + H2(g)`:`2${m}(s) + 6H^+ -> 2${ion(m,3)} + 3H2(g)`,['nonitric'],k,-150*n/2,`${m} থেকে বর্ণহীন H₂-এর বুদবুদ ওঠে; জ্বলন্ত কাঠি ধরলে 'পপ' শব্দ হয়।`)});
MET.forEach(([m,n,E],i)=>MET.slice(i+1).forEach(([q,p])=>{const g=n*p/gcd(n,p),a=g/n,b=g/p;mk(`x:${m}:${q}`,`${c1(a)}${m}(s) + ${c1(b)}${ion(q,p)} -> ${c1(a)}${ion(m,n)} + ${c1(b)}${q}(s)`,[],m==='Al'?.12:m==='Mg'?.8:.3,-200,`বেশি সক্রিয় ${m} কম সক্রিয় ${q}-কে সরিয়ে দেয়; ${m}-এর গায়ে ${SD[q][1]} ${q} জমে।`)}));
['Mg','Zn','Fe'].forEach(m=>mk('x3:'+m,m==='Fe'?'Fe(s) + 2Fe^3+ -> 3Fe^2+':`${m}(s) + 2Fe^3+ -> ${ion(m,2)} + 2Fe^2+`,[],.25,-100,'হলদে বাদামি Fe³⁺ বিজারিত হয়ে হালকা সবুজ Fe²⁺ হয়।'));
mk('x3:Cu','Cu(s) + 2Fe^3+ -> Cu^2+ + 2Fe^2+',[],.06,0,'কপার ধীরে দ্রবীভূত হয়।');
/* ---- pH ---- */
const WEAK={'CH3COOH':['CH3COOH','CH3COO^-'],'CO3':['HCO3^-','CO3^2-','CO2'],'C2O4':['C2O4^2-','H2C2O4'],'S':['S^2-','H2S'],'PO4':['PO4^3-','H3PO4'],'SO4':['SO4^2-'],'SO3':['SO3^2-'],'NO2':['NO2^-'],'Cr':['CrO4^2-']};
const PK={'CH3COOH':[4.76],'CO3':[6.35,10.33],'C2O4':[1.27,4.27],'S':[7.0,12.9],'PO4':[2.15,7.2,12.35],'SO4':[-3,1.99],'SO3':[1.85,7.2],'NO2':[3.3],'Cr':[.7,6.5]};
const HYD={'Fe^3+':2.2,'Al^3+':5,'Cr^3+':4,'Cu^2+':8,'Zn^2+':9,'Fe^2+':9.5,'Pb^2+':7.8,'Ni^2+':9.9,'Co^2+':9.7,'Sn^2+':3.4,'Hg^2+':3.7,'Bi^3+':1.6};
function pHof(sp,V){ /* sp: mmol, V: mL */
 if(!(V>0))return null;const C={};let Q=0;const wk={};const inW={};for(const w in WEAK)WEAK[w].forEach(x=>inW[x]=w);
 for(const f in sp){const c=sp[f]/V;if(!(c>1e-12)||/\((s|m|g)\)$/.test(f)||SD[f]&&!(f in AQ))continue;if(f==='H^+'||f==='OH^-')continue;if(inW[f]){wk[inW[f]]=(wk[inW[f]]||0)+c;continue}if(f==='NH3'||f==='NH4^+'){C.N=(C.N||0)+c;continue}if(HYD[f]!=null){C[f]=c;continue}Q+=charge(f)*c}
 const fn=p=>{const H=Math.pow(10,-p);let s=Q+H-1e-14/H;if(C.N)s+=C.N*H/(H+Math.pow(10,-9.25));for(const f in C)if(f!=='N'){const K=Math.pow(10,-HYD[f]);s+=C[f]*(charge(f)-K/(K+H))}
  for(const w in wk){const pk=PK[w];let t=1,d=1,num=0;pk.forEach((k,i)=>{t*=Math.pow(10,-k)/H;d+=t;num+=(i+1)*t});s-=wk[w]*num/d}return s};
 let a=-1.2,b=15.2;for(let i=0;i<60;i++){const m=(a+b)/2;fn(m)>0?a=m:b=m}return(a+b)/2}
/* ---- ধাপ চালানো ---- */
const phase=f=>f.endsWith('(g)')?'g':(f.endsWith('(s)')||f.endsWith('(m)'))?'s':'aq';
function step(v,dt,ev){ /* v:{V,T,sp,dry,gas}, ev(rule,extent) */
 const n=v.sp,V=v.V;
 /* শুকনো কঠিন পানিতে গলে */
 if(V>0)for(const f in v.dry){const ions=SALT[f];if(!ions){n[f+'(s)']=(n[f+'(s)']||0)+v.dry[f];delete v.dry[f];continue}const d=v.dry[f]*(1-Math.exp(-dt*2.2));v.dry[f]-=d;ions.split(' ').map(term).forEach(([s,c])=>{if(s!=='H2O')n[s]=(n[s]||0)+d*c});const heat={NaOH:-44,KOH:-57,CuSO4:-66,CaCl2:-82,NH4Cl:15,NH4NO3:26,KNO3:35,Na2CO3:-27,AlCl3:-330}[f];if(heat)v.T-=heat*d/(4.18*Math.max(V,1));if(v.dry[f]<1e-4){ions.split(' ').map(term).forEach(([s,c])=>{if(s!=='H2O')n[s]=(n[s]||0)+(v.dry[f]||0)*c});delete v.dry[f]}}
 else for(const d of DRY){const m=v.dry[d.f]||n[d.f+'(s)'];if(m>1e-3&&v.T>=d.t){const p=d.p||(d.p=parseEq(d.eq));const a=p.l[0][1];let x=m*(1-Math.exp(-dt*.7))+.004;x=Math.min(x,m);const src=v.dry[d.f]?v.dry:n,key=v.dry[d.f]?d.f:d.f+'(s)';src[key]-=x;if(src[key]<1e-3)delete src[key];p.r.forEach(([s,c])=>{const q=x*c/a;if(s.endsWith('(g)'))v.gas[s]=(v.gas[s]||0)+q;else if(SALT[s]||SCOL[s])v.dry[s]=(v.dry[s]||0)+q;else n[s+'(s)']=(n[s+'(s)']||0)+q});ev&&ev({id:'dry:'+d.f,eq:d.eq,obs:d.obs},x)}}
 if(V>0){const hc=(n['H^+']||0)/V,oh=(n['OH^-']||0)/V,nc=(n['NO3^-']||0)/V;
 for(const r of REACT){let x=Infinity;for(const [s,c] of r.l){if(s==='H2O'||s==='O2(g)')continue;const a=n[s];if(!(a>1e-7)){x=0;break}x=Math.min(x,a/c)}if(x<=1e-7)continue;let ok=true;
  for(const c of r.cond){if(c==='hot')ok=v.T>(r.id==='am3'||r.id==='sl2'?50:62);else if(c==='warm')ok=v.T>45;else if(c==='cool')ok=v.T<45;else if(c==='conc')ok=hc>5.5;else if(c==='dil')ok=hc<=5.5;else if(c==='nonitric')ok=!(nc>.05&&nc>hc*.35);else if(c==='neut')ok=hc<.001;else if(c==='basic')ok=hc<.02;else if(c==='nh3')ok=(n.NH3||0)/V>.12;else if(c==='air')ok=true;else if(c==='never')ok=false;else if(c==='nomplx')ok=true;else if(c.endsWith('(s)'))ok=(n[c]||0)>1e-3;if(!ok)break}
  if(!ok)continue;
  if(r.id==='a:Al'&&hc<.02)continue;
  if(r.ksp){ /* Ksp পর্যন্ত */
   let lq=0;r.l.forEach(([s,c])=>lq+=c*Math.log(n[s]/V));if(lq<=Math.log(r.ksp))continue;let a=0,b=x;for(let i=0;i<34;i++){const m=(a+b)/2;let q=0;r.l.forEach(([s,c])=>q+=c*Math.log(Math.max(1e-30,(n[s]-c*m)/V)));q>Math.log(r.ksp)?a=m:b=m}x=a}
  else if(/^d:.*\(OH\)|^d:[A-Z][a-z]?\(/.test(r.id)&&hc<1e-5)continue;
  if(/^az/.test(r.id)&&oh<.02)continue;
  let e=x*(1-Math.exp(-r.k*dt));if(r.k<1)e=Math.min(x,e+.0006*V*dt*Math.min(1,r.k*6));if(e<=0)continue;if(x-e<1e-6)e=x;
  r.l.forEach(([s,c])=>{if(s!=='H2O'&&s!=='O2(g)'){n[s]-=e*c;if(n[s]<1e-7)delete n[s]}});
  r.r.forEach(([s,c])=>{if(s==='H2O'){return}if(s.endsWith('(g)'))v.gas[s]=(v.gas[s]||0)+e*c;else n[s]=(n[s]||0)+e*c});
  if(r.dh)v.T-=r.dh*e/(4.18*Math.max(V,1));
  ev&&ev(r,e)}
 /* চুনাপাথর/ব্যারাইট নয় এমন সামান্য দ্রবণীয় কঠিন আবার গলে */
 for(const r of REACT)if(r.ksp>1e-7){const s=r.r[0][0];if(n[s]>1e-6){let q=0;r.l.forEach(([a,c])=>q+=c*Math.log(Math.max(1e-9,(n[a]||0)/V)));if(v.T>65)q-=2.5;if(q<Math.log(r.ksp)-.2){const d=Math.min(n[s],.0008*V*dt*(v.T>65?25:1));n[s]-=d;if(n[s]<1e-6)delete n[s];r.l.forEach(([a,c])=>n[a]=(n[a]||0)+d*c)}}}}
 return v}
/* ---- রং ---- */
const hx=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
const IND={ph:['ফেনলফথ্যালিন',[[8.2,null],[9.2,'#f29ac5'],[10.2,'#e0257f']]],mo:['মিথাইল অরেঞ্জ',[[3.1,'#ee3a22'],[3.8,'#f58a2a'],[4.4,'#ffd23a']]],mr:['মিথাইল রেড',[[4.4,'#e5304b'],[5.3,'#f28f3b'],[6.2,'#ffe04a']]],lt:['লিটমাস',[[4.5,'#e2435a'],[6.5,'#9a62b8'],[8.3,'#3f5fd0']]],ui:['ইউনিভার্সাল',[[1,'#d8142a'],[3,'#f0502a'],[4.5,'#fb8f2c'],[6,'#f9d22e'],[7,'#48b04a'],[8.5,'#1f9d8f'],[10,'#2a62c9'],[12,'#4a34a8'],[14,'#5a1f8a']]],bt:['ব্রোমোথাইমল ব্লু',[[6,'#ffd83a'],[6.8,'#5db36a'],[7.6,'#2b63cf']]],st:['স্টার্চ',null]};
function indCol(k,p){const s=IND[k][1];if(!s)return null;if(p<=s[0][0])return s[0][1]?hx(s[0][1]):null;for(let i=1;i<s.length;i++)if(p<=s[i][0]){const t=(p-s[i-1][0])/(s[i][0]-s[i-1][0]);const a=s[i-1][1]?hx(s[i-1][1]):[250,250,252],b=hx(s[i][1]);return a.map((v,j)=>v+(b[j]-v)*t)}return hx(s[s.length-1][1])}
function colour(v){ /* {c:[r,g,b], a:স্বচ্ছতা, solids:[{f,col,n}] } */
 let A=[.03,.012,0];const V=Math.max(v.V,.001);
 const add=(rgb,x)=>rgb.forEach((q,i)=>A[i]+=-Math.log(Math.max(4,q)/255)*x);
 for(const f in v.sp){const q=AQ[f];if(q){const x=v.sp[f]/V/q[1];if(x>.002)add(hx(q[0]),Math.min(x,6))}}
 if(v.ind){const p=v.pH==null?7:v.pH;for(const k in v.ind){if(k==='st'){const i=(v.sp.I2||0)/V;if(i>2e-5)add([22,24,70],Math.min(4,i/4e-4))}else{const c=indCol(k,p);if(c)add(c,Math.min(1.6,v.ind[k]/V*8))}}}
 const T=A.map(a=>Math.exp(-a));const c=T.map(t=>Math.round(255*t));const sat=1-Math.min(...T);const solids=[];
 for(const f in v.sp)if(phase(f)==='s'&&v.sp[f]>2e-3){const b=f.replace(/\(s\)$/,'');solids.push({f:b,n:v.sp[f],col:(SD[b]||SD[f]||['#ddd'])[0],metal:MET.some(m=>m[0]===b)||b==='Na'||b==='K'||b==='Ca'})}
 for(const f in v.dry)if(v.dry[f]>1e-3)solids.push({f,n:v.dry[f],col:SCOL[f]||(SD[f]||['#fafafa'])[0],dry:1});
 return{c,a:Math.min(.94,.30+sat*.75),solids}}
const GASN={'H2(g)':'হাইড্রোজেন','O2(g)':'অক্সিজেন','CO2(g)':'কার্বন ডাইঅক্সাইড','NH3(g)':'অ্যামোনিয়া','SO2(g)':'সালফার ডাইঅক্সাইড','SO3(g)':'সালফার ট্রাইঅক্সাইড','H2S(g)':'হাইড্রোজেন সালফাইড','NO2(g)':'নাইট্রোজেন ডাইঅক্সাইড','NO(g)':'নাইট্রিক অক্সাইড','Cl2(g)':'ক্লোরিন','HCl(g)':'হাইড্রোজেন ক্লোরাইড','N2(g)':'নাইট্রোজেন','H2O(g)':'জলীয় বাষ্প'};
const GASC={'NO2(g)':'#a5521c','NO(g)':'#b9682e','Cl2(g)':'#c3cf4a','HCl(g)':'#ffffff','NH3(g)':'#f4f7fb','SO3(g)':'#ffffff','H2O(g)':'#ffffff'};
/* ---- সমীকরণ সমতা: যেকোনো বিক্রিয়া ---- */
function balance(L,Rr){const all=[...L,...Rr],A=all.map(f=>atoms(f)),els=[...new Set(A.flatMap(a=>Object.keys(a.a)))];const rows=els.map(e=>A.map((a,i)=>(a.a[e]||0)*(i<L.length?1:-1)));if(A.some(a=>a.q))rows.push(A.map((a,i)=>a.q*(i<L.length?1:-1)));
 const g=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};const m=rows.map(r=>r.slice()),n=all.length;let r=0;const piv=[];for(let c=0;c<n&&r<m.length;c++){let p=-1;for(let i=r;i<m.length;i++)if(m[i][c]){p=i;break}if(p<0)continue;[m[r],m[p]]=[m[p],m[r]];for(let i=0;i<m.length;i++)if(i!==r&&m[i][c]){const a=m[r][c],b=m[i][c];m[i]=m[i].map((v,j)=>v*a-m[r][j]*b);const k=m[i].reduce(g,0)||1;m[i]=m[i].map(v=>v/k)}piv.push(c);r++}
 const free=[...Array(n).keys()].filter(c=>!piv.includes(c));if(free.length!==1)return{err:free.length?'many':'none'};const f=free[0];let D=1;piv.forEach((c,i)=>{const a=Math.abs(m[i][c]);D=D*a/g(D,a)});const x=Array(n).fill(0);x[f]=D;piv.forEach((c,i)=>x[c]=-m[i][f]*D/m[i][c]);const k=x.reduce(g,0)||1;let y=x.map(v=>v/k);if(y.every(v=>v<0))y=y.map(v=>-v);if(y.some(v=>v<=0||!Number.isInteger(v)))return{err:'neg'};return{l:y.slice(0,L.length),r:y.slice(L.length)}}
const bare=f=>f.replace(/\^.*$/,'');
function salt(c,a){const p=charge(c),q=-charge(a),g=((x,y)=>{while(y)[x,y]=[y,x%y];return x})(p,q),i=q/g,j=p/g;let C=bare(c),A=bare(a);const poly=s=>s[0]!=='['&&(s.match(/[A-Z]/g)||[]).length>1||s==='NH4';const w=(s,n)=>n>1?(poly(s)?`(${s})${n}`:s[0]==='['?`${s}${n}`:s+n):s;if(A==='CH3COO')return C==='H'?'CH3COOH':(j>1?`(CH3COO)${j}`:'CH3COO')+w(C,i);return w(C,i)+w(A,j)}
const INS=new Set(PPT.map(p=>p[2]));
const FULL={cn1:'Cu + 4 HNO3 -> Cu(NO3)2 + 2 NO2 + 2 H2O',cn2:'3 Cu + 8 HNO3 -> 3 Cu(NO3)2 + 2 NO + 4 H2O',cn3:'3 Ag + 4 HNO3 -> 3 AgNO3 + NO + 2 H2O',cn4:'3 Zn + 8 HNO3 -> 3 Zn(NO3)2 + 2 NO + 4 H2O',cn5:'Fe + 4 HNO3 -> Fe(NO3)3 + NO + 2 H2O',cn6:'3 Mg + 8 HNO3 -> 3 Mg(NO3)2 + 2 NO + 4 H2O',cn7:'3 Pb + 8 HNO3 -> 3 Pb(NO3)2 + 2 NO + 4 H2O',cs1:'Cu + 2 H2SO4 -> CuSO4 + SO2 + 2 H2O',mh1:'MnO2 + 4 HCl -> MnCl2 + Cl2 + 2 H2O',wt1:'2 Na + 2 H2O -> 2 NaOH + H2',wt2:'2 K + 2 H2O -> 2 KOH + H2',wt3:'Ca + 2 H2O -> Ca(OH)2 + H2'};
function molecular(r,sp){if(FULL[r.id])return FULL[r.id];if(r.id.startsWith('dry:'))return r.eq.replace(/\((s|g|m)\)/g,'').replace(/(^| )(\d+)(?=[A-Z(])/g,'$1$2 ');try{const Lr=r.l.map(x=>x[0]),Rr=r.r.map(x=>x[0]);const pick=(list,not)=>list.filter(f=>(sp[f]||0)>1e-4&&!Lr.includes(f)&&!not.includes(f)).sort((a,b)=>sp[b]-sp[a]);
 const ch=f=>phase(f)==='aq'?charge(f):0;const cats=Lr.filter(f=>ch(f)>0),ans=Lr.filter(f=>ch(f)<0);if(!cats.length&&!ans.length)return Rr.some(f=>ch(f))?'':balOut(Lr.map(f=>f.replace(/\((s|g|m)\)$/,'')),Rr.map(f=>f.replace(/\((s|g|m)\)$/,'')));
 const sa=cats.length?pick(['Cl^-','NO3^-','SO4^2-','CH3COO^-','Br^-','I^-'],[]):[null],sc=ans.length?pick(['Na^+','K^+','NH4^+','Li^+','Ba^2+','Ca^2+','Mg^2+','Zn^2+','Cu^2+','Fe^2+'],Rr):[null];
 for(const a of sa)for(const c of sc){const mp=f=>{const q=ch(f);return q>0?(a?salt(f,a):null):q<0?(c?salt(c,f):null):f.replace(/\((s|g|m)\)$/,'')};
  const L=[...new Set(Lr.map(mp))],R0=Rr.map(f=>{const q=ch(f);if(q>0)return a?salt(f,a):null;if(q<0)return c?salt(c,f):null;return mp(f)});if(a&&c)R0.push(salt(c,a));const R2=[...new Set(R0)];if([...L,...R2].includes(null))continue;if(cats.some(k=>INS.has(salt(k,a||'Cl^-'))))continue;const o=balOut(L,R2);if(o)return o}
 return''}catch(e){return''}}
function balOut(L,R2){const both=L.filter(f=>R2.includes(f));if(both.length)return'';const b=balance(L,R2);if(b.err||[...b.l,...b.r].some(v=>v>40))return'';const j=(f,k)=>f.map((s,i)=>(k[i]>1?k[i]+' ':'')+s).join(' + ');return j(L,b.l)+' -> '+j(R2,b.r)}
const API={balance,molecular,salt,AQ,SD,SALT,SCOL,PPT,REACT,DRY,MET,IND,GASN,GASC,atoms,charge,parseEq,term,step,pHof,colour,indCol,phase,hx};
if(typeof module!=='undefined')module.exports=API;else root.Chem=API;
})(typeof window!=='undefined'?window:globalThis);
