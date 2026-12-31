// 两人对话练习：8 段 KET 难度的小对话。每句 [角色 A/B, 英文, 中文]。录音文件 audio/<对话id>_<序号>.mp3
window.TALKS = [
  { id: 'meet', title: '认识新同学', lines: [
    ['A', 'Hello! My name is Amy. What is your name?', '你好！我叫艾米。你叫什么名字？'],
    ['B', 'Hi, Amy. I am Ben. Nice to meet you.', '你好，艾米。我是本。很高兴认识你。'],
    ['A', 'Nice to meet you too. Where are you from?', '我也很高兴认识你。你是哪里人？'],
    ['B', 'I am from China. How about you?', '我来自中国。你呢？'],
    ['A', 'I am from England. How old are you?', '我来自英国。你几岁了？'],
    ['B', 'I am twelve years old. Let us be friends!', '我十二岁。我们做朋友吧！']
  ] },
  { id: 'shop', title: '买衣服', lines: [
    ['A', 'Good morning. Can I help you?', '早上好。有什么可以帮你的吗？'],
    ['B', 'Yes, please. I am looking for a jacket.', '好的，谢谢。我想找一件夹克。'],
    ['A', 'What colour would you like?', '你想要什么颜色的？'],
    ['B', 'Blue, please. Can I try it on?', '蓝色的。我可以试穿吗？'],
    ['A', 'Of course. It looks great on you.', '当然可以。你穿着很好看。'],
    ['B', 'Thank you. How much is it?', '谢谢。这件多少钱？'],
    ['A', 'It is twenty pounds.', '二十英镑。'],
    ['B', 'OK. I will take it.', '好的。我买了。']
  ] },
  { id: 'way', title: '问路', lines: [
    ['A', 'Excuse me. Where is the library?', '打扰一下。图书馆在哪里？'],
    ['B', 'Go straight on and turn left at the bank.', '一直往前走，在银行那里左转。'],
    ['A', 'Is it far from here?', '离这里远吗？'],
    ['B', 'No, it is not. It takes five minutes on foot.', '不远。走路五分钟就到。'],
    ['A', 'Thank you very much.', '非常感谢你。'],
    ['B', 'You are welcome. Have a nice day!', '不客气。祝你今天愉快！']
  ] },
  { id: 'food', title: '在餐馆点餐', lines: [
    ['A', 'Good evening. Are you ready to order?', '晚上好。可以点菜了吗？'],
    ['B', 'Yes. I would like chicken and rice, please.', '可以。我想要鸡肉和米饭。'],
    ['A', 'Would you like something to drink?', '你想喝点什么吗？'],
    ['B', 'A glass of orange juice, please.', '请给我一杯橙汁。'],
    ['A', 'Anything else?', '还要别的吗？'],
    ['B', 'No, thank you. That is all.', '不用了，谢谢。就这些。']
  ] },
  { id: 'sick', title: '身体不舒服', lines: [
    ['A', 'You look tired. What is the matter?', '你看起来很累。怎么了？'],
    ['B', 'I have a headache and I feel cold.', '我头疼，还觉得冷。'],
    ['A', 'Oh dear. Did you sleep well last night?', '哎呀。你昨晚睡得好吗？'],
    ['B', 'No, I did not. I went to bed very late.', '不好。我很晚才睡。'],
    ['A', 'You should drink some water and have a rest.', '你应该喝点水，休息一下。'],
    ['B', 'OK. Thank you for your help.', '好的。谢谢你的帮助。']
  ] },
  { id: 'weekend', title: '周末做什么', lines: [
    ['A', 'What are you going to do this weekend?', '这个周末你打算做什么？'],
    ['B', 'I am going to play football with my friends.', '我打算和朋友们踢足球。'],
    ['A', 'That sounds fun. Can I come with you?', '听起来很有意思。我可以一起去吗？'],
    ['B', 'Sure! We will meet at the park at ten.', '当然！我们十点在公园见。'],
    ['A', 'Great. What should I bring?', '太好了。我应该带什么？'],
    ['B', 'Just bring some water. See you on Saturday!', '带点水就行。星期六见！']
  ] },
  { id: 'school', title: '聊学校', lines: [
    ['A', 'What is your favourite subject?', '你最喜欢哪门课？'],
    ['B', 'I like maths best. It is interesting.', '我最喜欢数学。它很有趣。'],
    ['A', 'Really? I think maths is difficult.', '真的吗？我觉得数学很难。'],
    ['B', 'I can help you. What subject do you like?', '我可以帮你。你喜欢哪门课？'],
    ['A', 'I like English. I want to visit London one day.', '我喜欢英语。我想有一天去伦敦看看。'],
    ['B', 'Good idea. Let us study together after school.', '好主意。放学后我们一起学习吧。']
  ] },
  { id: 'phone', title: '打电话约时间', lines: [
    ['A', 'Hello. Is that Tom?', '你好。是汤姆吗？'],
    ['B', 'Yes, it is. Who is speaking?', '是的。请问你是谁？'],
    ['A', 'It is Lucy. Are you free tomorrow afternoon?', '我是露西。你明天下午有空吗？'],
    ['B', 'Yes, I am. Why?', '有空。怎么了？'],
    ['A', 'Would you like to go to the cinema with me?', '你想和我一起去看电影吗？'],
    ['B', 'I would love to. What time does the film start?', '我很想去。电影几点开始？'],
    ['A', 'It starts at three. Let us meet at half past two.', '三点开始。我们两点半见吧。'],
    ['B', 'OK. See you tomorrow!', '好的。明天见！']
  ] }
];
