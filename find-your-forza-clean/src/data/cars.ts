import type { Car } from "../types";

// Starter car database for Find Your Forza.
// Source format follows the official Forza Horizon 6 car list columns.
// Style tags are Find Your Forza's matching layer and can be edited over time.
export const cars: Car[] = [
  { id:"ford-1966-gt40-mk-ii", make:"Ford", year:1966, name:"#2 GT40 Mk II", type:"Classic Racers", pi:666, classLetter:"A", country:"USA", collection:"Autoshow, Wheelspin", styles:["Stable Aggressor","Power Addict","Rotation Hunter"], roadBias:10, dirtBias:1 },
  { id:"ford-2005-gt", make:"Ford", year:2005, name:"GT", type:"Retro Supercars", pi:676, classLetter:"A", country:"USA", collection:"Collection Journal", styles:["Stable Aggressor","Power Addict","Grip King"], roadBias:9, dirtBias:1 },
  { id:"ford-2017-gt", make:"Ford", year:2017, name:"GT", type:"Modern Supercars", pi:757, classLetter:"S1", country:"USA", collection:"Autoshow, Wheelspin", styles:["Grip King","Power Addict","Meta Chaser"], roadBias:10, dirtBias:1 },
  { id:"ford-1985-rs200-evolution", make:"Ford", year:1985, name:"RS200 Evolution", type:"Rally Monsters", pi:710, classLetter:"S1", country:"USA", collection:"Seasonal", styles:["Rally Specialist","Power Addict","Meta Chaser"], roadBias:5, dirtBias:10 },
  { id:"ford-1977-escort-rs1800", make:"Ford", year:1977, name:"#5 Escort RS1800 MkII", type:"Classic Rally", pi:544, classLetter:"B", country:"USA", collection:"Autoshow, Wheelspin", styles:["Rally Specialist","Rotation Hunter","Technical Driver"], roadBias:5, dirtBias:9 },
  { id:"ford-2024-mustang-dark-horse", make:"Ford", year:2024, name:"Mustang Dark Horse", type:"Modern Muscle", pi:669, classLetter:"A", country:"USA", collection:"Autoshow, Collection Journal", styles:["Power Addict","Stable Aggressor","Chaos Driver"], roadBias:8, dirtBias:1 },

  { id:"nissan-1969-fairlady-z-432", make:"Nissan", year:1969, name:"Fairlady Z 432", type:"Classic Sports Cars", pi:369, classLetter:"D", country:"Japan", collection:"Autoshow, Wheelspin", styles:["Stable Aggressor","Rotation Hunter","Technical Driver"], roadBias:9, dirtBias:2 },
  { id:"nissan-1971-skyline-2000gtr", make:"Nissan", year:1971, name:"Skyline 2000GT-R", type:"Classic Sports Cars", pi:380, classLetter:"D", country:"Japan", collection:"Collection Journal", styles:["Stable Aggressor","Rotation Hunter"], roadBias:9, dirtBias:2 },
  { id:"nissan-1973-skyline-ht-2000gtr", make:"Nissan", year:1973, name:"Skyline H/T 2000GT-R", type:"Classic Sports Cars", pi:407, classLetter:"C", country:"Japan", collection:"Autoshow, Wheelspin", styles:["Stable Aggressor","Rotation Hunter"], roadBias:9, dirtBias:2 },
  { id:"nissan-1992-skyline-gtr", make:"Nissan", year:1992, name:"Skyline GT-R", type:"Retro Sports Cars", pi:541, classLetter:"B", country:"Japan", collection:"Autoshow, Wheelspin", styles:["Grip King","Stable Aggressor","Rally Specialist"], roadBias:8, dirtBias:5 },
  { id:"nissan-1997-skyline-gtr-vspec", make:"Nissan", year:1997, name:"Skyline GT-R V-Spec", type:"Retro Sports Cars", pi:555, classLetter:"B", country:"Japan", collection:"Seasonal", styles:["Grip King","Stable Aggressor","Meta Chaser"], roadBias:9, dirtBias:4 },
  { id:"nissan-1998-r390-gt1", make:"Nissan", year:1998, name:"R390 (GT1)", type:"Retro Supercars", pi:774, classLetter:"S1", country:"Japan", collection:"Collection Journal", styles:["Grip King","Meta Chaser","Power Addict"], roadBias:10, dirtBias:1 },
  { id:"nissan-2002-silvia-specr", make:"Nissan", year:2002, name:"Silvia Spec-R", type:"Retro Sports Cars", pi:551, classLetter:"B", country:"Japan", collection:"Autoshow, Wheelspin", styles:["Rotation Hunter","Stable Aggressor","Technical Driver"], roadBias:9, dirtBias:2 },
  { id:"nissan-2024-z-nismo", make:"Nissan", year:2024, name:"Z NISMO", type:"Modern Sports Cars", pi:652, classLetter:"A", country:"Japan", collection:"Autoshow, Wheelspin", styles:["Stable Aggressor","Power Addict","Rotation Hunter"], roadBias:9, dirtBias:1 },

  { id:"datsun-1969-2000-roadster", make:"Datsun", year:1969, name:"2000 Roadster", type:"Classic Sports Cars", pi:323, classLetter:"D", country:"Japan", collection:"Seasonal", styles:["Momentum Driver","Technical Driver","Rotation Hunter"], roadBias:8, dirtBias:2 },
  { id:"datsun-1970-510", make:"Datsun", year:1970, name:"510", type:"Classic Sports Cars", pi:143, classLetter:"D", country:"Japan", collection:"Autoshow, Wheelspin", styles:["Technical Driver","Rotation Hunter","Momentum Driver"], roadBias:8, dirtBias:3 },
  { id:"datsun-1972-240z-time-attack", make:"Datsun", year:1972, name:"#269 Attacking the Clock Racing 240Z 'All Carbon Hill Climb Beast'", type:"Extreme Track Toys", pi:951, classLetter:"R", country:"Japan", collection:"Autoshow", addOns:"DLC Car Pass", styles:["Stable Aggressor","Grip King","Meta Chaser"], roadBias:10, dirtBias:1 },

  { id:"ferrari-1984-288-gto", make:"Ferrari", year:1984, name:"288 GTO", type:"Retro Supercars", pi:643, classLetter:"A", country:"Italy", collection:"Wheelspin, Seasonal", styles:["Stable Aggressor","Power Addict","Rotation Hunter"], roadBias:10, dirtBias:1 },
  { id:"ferrari-1987-f40", make:"Ferrari", year:1987, name:"F40", type:"Retro Supercars", pi:678, classLetter:"A", country:"Italy", collection:"Autoshow, Collection Journal", styles:["Stable Aggressor","Power Addict","Rotation Hunter"], roadBias:10, dirtBias:1 },
  { id:"ferrari-1989-f40-competizione", make:"Ferrari", year:1989, name:"F40 Competizione", type:"Retro Racers", pi:948, classLetter:"R", country:"Italy", collection:"Autoshow, Wheelspin", styles:["Grip King","Power Addict","Meta Chaser"], roadBias:10, dirtBias:1 },
  { id:"ferrari-1992-512-tr", make:"Ferrari", year:1992, name:"512 TR", type:"Retro Supercars", pi:615, classLetter:"A", country:"Italy", collection:"Wheelspin, Seasonal", styles:["Stable Aggressor","Power Addict"], roadBias:9, dirtBias:1 },
  { id:"ferrari-1995-f50", make:"Ferrari", year:1995, name:"F50", type:"Retro Supercars", pi:678, classLetter:"A", country:"Italy", collection:"Autoshow, Wheelspin", styles:["Power Addict","Rotation Hunter","Stable Aggressor"], roadBias:10, dirtBias:1 },
  { id:"ferrari-2019-488-pista", make:"Ferrari", year:2019, name:"488 Pista", type:"Track Toys", pi:803, classLetter:"S2", country:"Italy", collection:"Autoshow, Wheelspin", styles:["Grip King","Meta Chaser","Power Addict"], roadBias:10, dirtBias:1 },

  { id:"mg-1986-metro-6r4", make:"MG", year:1986, name:"Metro 6R4", type:"Rally Monsters", pi:627, classLetter:"A", country:"UK", collection:"Autoshow, Collection Journal, Wheelspin", styles:["Rally Specialist","Power Addict","Chaos Driver"], roadBias:4, dirtBias:10 },
  { id:"mazda-1990-savanna-rx7", make:"Mazda", year:1990, name:"Savanna RX-7", type:"Retro Sports Cars", pi:451, classLetter:"C", country:"Japan", collection:"Autoshow, Wheelspin", styles:["Rotation Hunter","Technical Driver","Momentum Driver"], roadBias:9, dirtBias:2 },
  { id:"mazda-1992-rx7-type-r", make:"Mazda", year:1992, name:"RX-7 Type R", type:"Retro Sports Cars", pi:548, classLetter:"B", country:"Japan", collection:"Autoshow, Collection Journal", styles:["Rotation Hunter","Stable Aggressor","Technical Driver"], roadBias:9, dirtBias:2 },
  { id:"mazda-2011-rx8-r3", make:"Mazda", year:2011, name:"RX-8 R3", type:"Modern Sports Cars", pi:508, classLetter:"B", country:"Japan", collection:"Autoshow, Wheelspin", styles:["Rotation Hunter","Technical Driver"], roadBias:8, dirtBias:2 },
  { id:"mazda-1991-787b", make:"Mazda", year:1991, name:"#55 Mazda 787B", type:"Retro Racers", pi:988, classLetter:"R", country:"Japan", collection:"Collection Journal", styles:["Meta Chaser","Grip King","Technical Driver"], roadBias:10, dirtBias:1 },

  { id:"honda-1992-nsx-r", make:"Honda", year:1992, name:"NSX-R", type:"Retro Sports Cars", pi:572, classLetter:"B", country:"Japan", collection:"Autoshow, Wheelspin", styles:["Trail Braker","Technical Driver","Rotation Hunter"], roadBias:10, dirtBias:1 },
  { id:"honda-2003-s2000", make:"Honda", year:2003, name:"S2000", type:"Modern Sports Cars", pi:503, classLetter:"B", country:"Japan", collection:"Autoshow, Wheelspin", styles:["Trail Braker","Rotation Hunter","Technical Driver"], roadBias:9, dirtBias:1 },
  { id:"honda-2005-nsx-r", make:"Honda", year:2005, name:"NSX-R", type:"Retro Sports Cars", pi:570, classLetter:"B", country:"Japan", collection:"Autoshow, Collection Journal", styles:["Trail Braker","Technical Driver","Grip King"], roadBias:10, dirtBias:1 },

  { id:"toyota-1998-supra-rz", make:"Toyota", year:1998, name:"Supra RZ", type:"Retro Sports Cars", pi:529, classLetter:"B", country:"Japan", collection:"Autoshow, Collection Journal, Wheelspin", styles:["Power Addict","Stable Aggressor","Rotation Hunter"], roadBias:9, dirtBias:1 },
  { id:"toyota-2020-gr-supra", make:"Toyota", year:2020, name:"GR Supra", type:"Modern Sports Cars", pi:616, classLetter:"A", country:"Japan", collection:"Autoshow, Collection Journal, Wheelspin", styles:["Power Addict","Stable Aggressor"], roadBias:9, dirtBias:1 },
  { id:"toyota-1985-sprinter-trueno", make:"Toyota", year:1985, name:"Sprinter Trueno GT Apex", type:"Retro Sports Cars", pi:376, classLetter:"D", country:"Japan", collection:"Autoshow, Wheelspin", styles:["Momentum Driver","Rotation Hunter","Technical Driver"], roadBias:8, dirtBias:2 },
  { id:"toyota-1995-mr2-gt", make:"Toyota", year:1995, name:"MR2 GT", type:"Retro Sports Cars", pi:522, classLetter:"B", country:"Japan", collection:"Autoshow, Wheelspin", styles:["Trail Braker","Rotation Hunter","Technical Driver"], roadBias:9, dirtBias:1 },
  { id:"toyota-2021-gr-yaris", make:"Toyota", year:2021, name:"GR Yaris", type:"Modern Rally", pi:558, classLetter:"B", country:"Japan", collection:"Autoshow, Wheelspin", styles:["Rally Specialist","Grip King","Technical Driver"], roadBias:6, dirtBias:9 },

  { id:"mitsubishi-1995-lancer-evo-iii", make:"Mitsubishi", year:1995, name:"Lancer Evolution III GSR", type:"Retro Rally", pi:518, classLetter:"B", country:"Japan", collection:"Collection Journal", styles:["Rally Specialist","Grip King","Stable Aggressor"], roadBias:6, dirtBias:10 },
  { id:"mitsubishi-2001-evo-vi-tme", make:"Mitsubishi", year:2001, name:"Lancer Evolution VI GSR TM Edition", type:"Retro Rally", pi:574, classLetter:"B", country:"Japan", collection:"Autoshow", styles:["Rally Specialist","Grip King","Stable Aggressor"], roadBias:7, dirtBias:10 },
  { id:"mitsubishi-2008-evo-x", make:"Mitsubishi", year:2008, name:"Lancer Evolution X GSR", type:"Modern Rally", pi:534, classLetter:"B", country:"Japan", collection:"Autoshow, Wheelspin", styles:["Rally Specialist","Grip King"], roadBias:6, dirtBias:9 },

  { id:"subaru-1998-22b", make:"Subaru", year:1998, name:"Impreza 22B-STi Version", type:"Retro Rally", pi:600, classLetter:"B", country:"Japan", collection:"Autoshow, Wheelspin", styles:["Rally Specialist","Grip King","Stable Aggressor"], roadBias:7, dirtBias:10 },
  { id:"subaru-2005-wrx-sti", make:"Subaru", year:2005, name:"IMPREZA WRX STI", type:"Modern Rally", pi:570, classLetter:"B", country:"Japan", collection:"Autoshow, Wheelspin", styles:["Rally Specialist","Grip King"], roadBias:6, dirtBias:10 },
  { id:"subaru-2022-brz", make:"Subaru", year:2022, name:"BRZ", type:"Modern Sports Cars", pi:551, classLetter:"B", country:"Japan", collection:"Autoshow, Wheelspin", styles:["Rotation Hunter","Technical Driver","Momentum Driver"], roadBias:9, dirtBias:1 },

  { id:"chevrolet-2002-corvette-z06", make:"Chevrolet", year:2002, name:"Corvette Z06", type:"Retro Muscle", pi:602, classLetter:"A", country:"USA", collection:"Autoshow, Wheelspin", styles:["Stable Aggressor","Power Addict","Rotation Hunter"], roadBias:9, dirtBias:1 },
  { id:"chevrolet-2015-corvette-z06", make:"Chevrolet", year:2015, name:"Corvette Z06", type:"Modern Muscle", pi:755, classLetter:"S1", country:"USA", collection:"Autoshow, Wheelspin", styles:["Power Addict","Stable Aggressor","Meta Chaser"], roadBias:9, dirtBias:1 },
  { id:"chevrolet-2023-corvette-z06", make:"Chevrolet", year:2023, name:"Corvette Z06", type:"Track Toys", pi:763, classLetter:"S1", country:"USA", collection:"Autoshow, Wheelspin", styles:["Grip King","Power Addict","Meta Chaser"], roadBias:10, dirtBias:1 },

  { id:"dodge-1999-viper-gts-acr", make:"Dodge", year:1999, name:"Viper GTS ACR", type:"Retro Muscle", pi:598, classLetter:"B", country:"USA", collection:"Autoshow", styles:["Power Addict","Chaos Driver","Stable Aggressor"], roadBias:8, dirtBias:1 },
  { id:"dodge-2008-viper-acr", make:"Dodge", year:2008, name:"Viper SRT-10 ACR", type:"Track Toys", pi:735, classLetter:"S1", country:"USA", collection:"Autoshow, Wheelspin", styles:["Power Addict","Grip King","Stable Aggressor"], roadBias:10, dirtBias:1 },
  { id:"srt-2013-viper-gts", make:"SRT", year:2013, name:"Viper GTS", type:"Modern Muscle", pi:707, classLetter:"S1", country:"USA", collection:"Autoshow, Wheelspin, Loyalty", styles:["Power Addict","Stable Aggressor","Chaos Driver"], roadBias:9, dirtBias:1 },

  { id:"bmw-1988-m3", make:"BMW", year:1988, name:"M3", type:"Retro Super Saloons", pi:474, classLetter:"C", country:"Germany", collection:"Autoshow, Wheelspin", styles:["Technical Driver","Rotation Hunter","Momentum Driver"], roadBias:9, dirtBias:2 },
  { id:"bmw-1997-m3", make:"BMW", year:1997, name:"M3", type:"Retro Super Saloons", pi:549, classLetter:"B", country:"Germany", collection:"Autoshow, Wheelspin", styles:["Stable Aggressor","Rotation Hunter","Technical Driver"], roadBias:9, dirtBias:2 },
  { id:"bmw-2020-m2-competition", make:"BMW", year:2020, name:"M2 Competition Coupé", type:"Modern Super Saloons", pi:656, classLetter:"A", country:"Germany", collection:"Wheelspin, Seasonal", styles:["Stable Aggressor","Rotation Hunter"], roadBias:9, dirtBias:1 },

  { id:"porsche-1970-917-lh", make:"Porsche", year:1970, name:"#3 917 LH", type:"Classic Racers", pi:777, classLetter:"S1", country:"Germany", collection:"Autoshow, Collection Journal", styles:["Power Addict","Meta Chaser","Grip King"], roadBias:10, dirtBias:1 },
  { id:"porsche-1989-944-turbo", make:"Porsche", year:1989, name:"944 Turbo", type:"Retro Sports Cars", pi:539, classLetter:"B", country:"Germany", collection:"Autoshow, Wheelspin", styles:["Stable Aggressor","Rotation Hunter","Technical Driver"], roadBias:9, dirtBias:1 },
  { id:"porsche-2018-718-cayman-gts", make:"Porsche", year:2018, name:"718 Cayman GTS", type:"Modern Sports Cars", pi:675, classLetter:"A", country:"Germany", collection:"Autoshow, Wheelspin", styles:["Grip King","Technical Driver","Trail Braker"], roadBias:9, dirtBias:1 },

  { id:"lamborghini-1997-diablo-sv", make:"Lamborghini", year:1997, name:"Diablo SV", type:"Retro Supercars", pi:649, classLetter:"A", country:"Italy", collection:"Collection Journal", styles:["Power Addict","Chaos Driver","Stable Aggressor"], roadBias:8, dirtBias:1 },
  { id:"lamborghini-2020-huracan-sto", make:"Lamborghini", year:2020, name:"Huracán STO", type:"Track Toys", pi:783, classLetter:"S1", country:"Italy", collection:"Autoshow, Wheelspin", styles:["Grip King","Meta Chaser","Technical Driver"], roadBias:10, dirtBias:1 },

  { id:"mclaren-1993-f1", make:"McLaren", year:1993, name:"F1", type:"Retro Supercars", pi:713, classLetter:"S1", country:"UK", collection:"Autoshow, Wheelspin", styles:["Power Addict","Meta Chaser"], roadBias:9, dirtBias:1 },
  { id:"mclaren-2018-600lt", make:"McLaren", year:2018, name:"600LT Coupé", type:"Track Toys", pi:780, classLetter:"S1", country:"UK", collection:"Autoshow", styles:["Trail Braker","Technical Driver","Grip King"], roadBias:10, dirtBias:1 },

  { id:"lotus-1999-elise-s1", make:"Lotus", year:1999, name:"Elise Series 1 Sport 190", type:"Retro Sports Cars", pi:589, classLetter:"B", country:"UK", collection:"Autoshow, Wheelspin", styles:["Momentum Driver","Technical Driver","Trail Braker"], roadBias:10, dirtBias:1 },
  { id:"lexus-2010-lfa", make:"Lexus", year:2010, name:"LFA", type:"Modern Supercars", pi:699, classLetter:"A", country:"Japan", collection:"Autoshow", styles:["Stable Aggressor","Technical Driver","Power Addict"], roadBias:9, dirtBias:1 },
  { id:"mercedes-benz-1990-190e-evo2", make:"Mercedes-Benz", year:1990, name:"190 E 2.5-16 Evolution II", type:"Retro Super Saloons", pi:460, classLetter:"C", country:"Germany", collection:"Autoshow", styles:["Technical Driver","Rotation Hunter","Stable Aggressor"], roadBias:9, dirtBias:2 },
  { id:"lancia-1974-stratos", make:"Lancia", year:1974, name:"Stratos HF Stradale", type:"Classic Rally", pi:483, classLetter:"C", country:"Italy", collection:"Collection Journal", styles:["Rally Specialist","Rotation Hunter","Chaos Driver"], roadBias:6, dirtBias:9 }
];
