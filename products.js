const SAMPLE_PRODUCTS=[
["Birthday Surprise Box","Birthday hampers","A cheerful birthday box with a personalised note, sweet treats and pretty surprises.",799,"🎂","#ffd8e8","birthday-surprise"],
["Bestie Forever Hamper","Friendship gifts","A thoughtful best-friend hamper with cute keepsakes and room for memories.",599,"💗","#f7d8f2","bestie-forever"],
["Chocolate Lover's Box","Chocolate hampers","A sweet collection for chocolate fans, finished with a ribbon and gift message.",499,"🍫","#f8dfc8","chocolate-lover"],
["Mini Self-Care Hamper","Personalised gifts","A cosy self-care selection for a little moment of me-time.",699,"🧴","#e4dafa","self-care"],
["Anniversary Love Box","Anniversary hampers","Celebrate your special day with a romantic keepsake box.",999,"💝","#ffd6df","anniversary-love"],
["Pretty Pink Hamper","Custom hampers","A pink-themed gift bundle with coordinated little treats.",899,"🎀","#ffd5e7","pretty-pink"],
["Bride-to-Be Gift Box","Wedding hampers","A celebratory bridal gift box for the bride-to-be.",1199,"👰","#f4dafa","bride-to-be"],
["Cute Stationery Hamper","Friendship gifts","Pastel stationery favourites for journaling, planning and gifting.",449,"🖊️","#e0e4ff","stationery"],
["Personalised Memory Box","Personalised gifts","A keepsake-inspired gift with space for a name and message.",799,"📸","#f9dfef","memory-box"],
["Festive Celebration Hamper","Festive gifts","A festive assortment presented in a colourful gift-ready package.",999,"🪔","#ffe6c7","festive-celebration"],
["Just Because Gift Box","Surprise gifts","A little surprise for no particular reason.",549,"🌷","#e0f1e5","just-because"],
["Luxury Mystery Hamper","Luxury hampers","A surprise-filled premium hamper with a theme of your choice.",1499,"🎁","#e8ddff","mystery-hamper"]
].map((p,i)=>({id:"sample-"+(i+1),name:p[0],category:p[1],description:p[2],price:p[3],emoji:p[4],tone:p[5],image:"assets/"+p[6]+".svg",sample:true}));