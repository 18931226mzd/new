const judgeOptions = [
  { key: 'A', text: '正确' },
  { key: 'B', text: '错误' }
];

window.APP_QUESTIONS = [
  {
    id: 'q001',
    type: 'single',
    stem: '在我国法律体系中，具有最高法律效力的是哪一部法律？',
    options: [
      { key: 'A', text: '《中华人民共和国宪法》' },
      { key: 'B', text: '《中华人民共和国民法典》' },
      { key: 'C', text: '《中华人民共和国刑法》' },
      { key: 'D', text: '《中华人民共和国教育法》' }
    ],
    correctAnswer: 'A',
    order: 1,
    published: true
  },
  {
    id: 'q002',
    type: 'single',
    stem: '宪法的修改，由全国人民代表大会以全体代表的多少以上多数通过？',
    options: [
      { key: 'A', text: '二分之一' },
      { key: 'B', text: '三分之二' },
      { key: 'C', text: '四分之三' },
      { key: 'D', text: '全体一致' }
    ],
    correctAnswer: 'B',
    order: 2,
    published: true
  },
  {
    id: 'q003',
    type: 'single',
    stem: '《中华人民共和国民法典》自哪一天起施行？',
    options: [
      { key: 'A', text: '2019年1月1日' },
      { key: 'B', text: '2020年1月1日' },
      { key: 'C', text: '2021年1月1日' },
      { key: 'D', text: '2022年1月1日' }
    ],
    correctAnswer: 'C',
    order: 3,
    published: true
  },
  {
    id: 'q004',
    type: 'single',
    stem: '下列哪一项不属于民事主体的类型？',
    options: [
      { key: 'A', text: '自然人' },
      { key: 'B', text: '法人' },
      { key: 'C', text: '非法人组织' },
      { key: 'D', text: '国家机关内设的临时会议' }
    ],
    correctAnswer: 'D',
    order: 4,
    published: true
  },
  {
    id: 'q005',
    type: 'single',
    stem: '自然人年满多少周岁，原则上为完全民事行为能力人？',
    options: [
      { key: 'A', text: '十六周岁' },
      { key: 'B', text: '十八周岁' },
      { key: 'C', text: '二十周岁' },
      { key: 'D', text: '二十二周岁' }
    ],
    correctAnswer: 'B',
    order: 5,
    published: true
  },
  {
    id: 'q006',
    type: 'single',
    stem: '八周岁以上的未成年人，原则上属于哪类民事行为能力人？',
    options: [
      { key: 'A', text: '完全民事行为能力人' },
      { key: 'B', text: '限制民事行为能力人' },
      { key: 'C', text: '无民事行为能力人' },
      { key: 'D', text: '视为完全民事行为能力人' }
    ],
    correctAnswer: 'B',
    order: 6,
    published: true
  },
  {
    id: 'q007',
    type: 'judge',
    stem: '无民事行为能力人实施的民事法律行为无效。',
    options: judgeOptions,
    correctAnswer: 'A',
    order: 7,
    published: true
  },
  {
    id: 'q008',
    type: 'single',
    stem: '合同当事人订立合同，通常需要经过哪两个基本阶段？',
    options: [
      { key: 'A', text: '要约与承诺' },
      { key: 'B', text: '申请与审批' },
      { key: 'C', text: '公证与登记' },
      { key: 'D', text: '协商与鉴定' }
    ],
    correctAnswer: 'A',
    order: 8,
    published: true
  },
  {
    id: 'q009',
    type: 'single',
    stem: '当事人约定的定金数额，不得超过主合同标的额的多少？',
    options: [
      { key: 'A', text: '百分之十' },
      { key: 'B', text: '百分之二十' },
      { key: 'C', text: '百分之三十' },
      { key: 'D', text: '百分之五十' }
    ],
    correctAnswer: 'B',
    order: 9,
    published: true
  },
  {
    id: 'q010',
    type: 'judge',
    stem: '赠与合同原则上是无偿合同。',
    options: judgeOptions,
    correctAnswer: 'A',
    order: 10,
    published: true
  },
  {
    id: 'q011',
    type: 'single',
    stem: '租赁期限不得超过多少年？',
    options: [
      { key: 'A', text: '十年' },
      { key: 'B', text: '十五年' },
      { key: 'C', text: '二十年' },
      { key: 'D', text: '三十年' }
    ],
    correctAnswer: 'C',
    order: 11,
    published: true
  },
  {
    id: 'q012',
    type: 'single',
    stem: '建筑物区分所有权中的专有部分，通常具有什么特点？',
    options: [
      { key: 'A', text: '可以独立使用并登记' },
      { key: 'B', text: '只能由物业公司使用' },
      { key: 'C', text: '不得转让' },
      { key: 'D', text: '必须由全体业主共同使用' }
    ],
    correctAnswer: 'A',
    order: 12,
    published: true
  },
  {
    id: 'q013',
    type: 'single',
    stem: '权利人领取遗失物时，应当向拾得人支付什么费用？',
    options: [
      { key: 'A', text: '任何情况下均无需支付' },
      { key: 'B', text: '拾得人主张的全部报酬' },
      { key: 'C', text: '拾得人因保管遗失物支出的必要费用' },
      { key: 'D', text: '遗失物价值的一半' }
    ],
    correctAnswer: 'C',
    order: 13,
    published: true
  },
  {
    id: 'q014',
    type: 'single',
    stem: '法定继承中，下列哪一组均属于第一顺序继承人？',
    options: [
      { key: 'A', text: '配偶、子女、父母' },
      { key: 'B', text: '兄弟姐妹、祖父母、外祖父母' },
      { key: 'C', text: '堂兄弟姐妹、表兄弟姐妹' },
      { key: 'D', text: '朋友、同事、邻居' }
    ],
    correctAnswer: 'A',
    order: 14,
    published: true
  },
  {
    id: 'q015',
    type: 'judge',
    stem: '非婚生子女与婚生子女享有同等的继承权。',
    options: judgeOptions,
    correctAnswer: 'A',
    order: 15,
    published: true
  },
  {
    id: 'q016',
    type: 'judge',
    stem: '遗嘱在任何情况下都必须采用书面形式。',
    options: judgeOptions,
    correctAnswer: 'B',
    order: 16,
    published: true
  },
  {
    id: 'q017',
    type: 'single',
    stem: '已满多少周岁的人犯罪，原则上应当负刑事责任？',
    options: [
      { key: 'A', text: '十二周岁' },
      { key: 'B', text: '十四周岁' },
      { key: 'C', text: '十六周岁' },
      { key: 'D', text: '十八周岁' }
    ],
    correctAnswer: 'C',
    order: 17,
    published: true
  },
  {
    id: 'q018',
    type: 'judge',
    stem: '已满十二周岁不满十四周岁的人，在符合法定特别条件时可以负刑事责任。',
    options: judgeOptions,
    correctAnswer: 'A',
    order: 18,
    published: true
  },
  {
    id: 'q019',
    type: 'judge',
    stem: '为了使国家、公共利益、本人或者他人的人身、财产等权利免受正在进行的不法侵害而采取的制止行为，属于正当防卫。',
    options: judgeOptions,
    correctAnswer: 'A',
    order: 19,
    published: true
  },
  {
    id: 'q020',
    type: 'single',
    stem: '紧急避险所针对的危险来源通常是哪一类？',
    options: [
      { key: 'A', text: '正在发生的危险' },
      { key: 'B', text: '尚未发生的任何风险' },
      { key: 'C', text: '已经结束的危险' },
      { key: 'D', text: '主观想象的困难' }
    ],
    correctAnswer: 'A',
    order: 20,
    published: true
  },
  {
    id: 'q021',
    type: 'single',
    stem: '行为人在犯罪过程中，自动放弃犯罪或者自动有效防止犯罪结果发生的，属于什么形态？',
    options: [
      { key: 'A', text: '犯罪预备' },
      { key: 'B', text: '犯罪未遂' },
      { key: 'C', text: '犯罪中止' },
      { key: 'D', text: '犯罪既遂' }
    ],
    correctAnswer: 'C',
    order: 21,
    published: true
  },
  {
    id: 'q022',
    type: 'judge',
    stem: '已经着手实行犯罪，由于犯罪分子意志以外的原因而未得逞的，是犯罪未遂。',
    options: judgeOptions,
    correctAnswer: 'A',
    order: 22,
    published: true
  },
  {
    id: 'q023',
    type: 'judge',
    stem: '过失行为只要造成损害结果，就一律构成犯罪并承担刑事责任。',
    options: judgeOptions,
    correctAnswer: 'B',
    order: 23,
    published: true
  },
  {
    id: 'q024',
    type: 'single',
    stem: '拘役的期限一般为多长？',
    options: [
      { key: 'A', text: '一个月以上六个月以下' },
      { key: 'B', text: '六个月以上一年以下' },
      { key: 'C', text: '一年以上三年以下' },
      { key: 'D', text: '三年以上七年以下' }
    ],
    correctAnswer: 'A',
    order: 24,
    published: true
  },
  {
    id: 'q025',
    type: 'single',
    stem: '管制的期限一般为多长？',
    options: [
      { key: 'A', text: '十五日以上六个月以下' },
      { key: 'B', text: '三个月以上二年以下' },
      { key: 'C', text: '一年以上五年以下' },
      { key: 'D', text: '三年以上十年以下' }
    ],
    correctAnswer: 'B',
    order: 25,
    published: true
  },
  {
    id: 'q026',
    type: 'single',
    stem: '有期徒刑的期限，除法律特别规定外，一般为多长？',
    options: [
      { key: 'A', text: '十五日以上三个月以下' },
      { key: 'B', text: '三个月以上一年以下' },
      { key: 'C', text: '六个月以上十五年以下' },
      { key: 'D', text: '二十年以上三十年以下' }
    ],
    correctAnswer: 'C',
    order: 26,
    published: true
  },
  {
    id: 'q027',
    type: 'judge',
    stem: '罚金属于我国刑法规定的一种附加刑。',
    options: judgeOptions,
    correctAnswer: 'A',
    order: 27,
    published: true
  },
  {
    id: 'q028',
    type: 'single',
    stem: '以非法占有为目的，秘密窃取他人财物的行为，通常构成什么罪？',
    options: [
      { key: 'A', text: '盗窃罪' },
      { key: 'B', text: '诈骗罪' },
      { key: 'C', text: '抢劫罪' },
      { key: 'D', text: '侵占罪' }
    ],
    correctAnswer: 'A',
    order: 28,
    published: true
  },
  {
    id: 'q029',
    type: 'single',
    stem: '行为人虚构事实、隐瞒真相，使他人基于错误认识处分财产，通常构成什么罪？',
    options: [
      { key: 'A', text: '盗窃罪' },
      { key: 'B', text: '诈骗罪' },
      { key: 'C', text: '抢夺罪' },
      { key: 'D', text: '职务侵占罪' }
    ],
    correctAnswer: 'B',
    order: 29,
    published: true
  },
  {
    id: 'q030',
    type: 'single',
    stem: '以暴力、胁迫或者其他方法抢劫公私财物的行为，构成什么罪？',
    options: [
      { key: 'A', text: '抢劫罪' },
      { key: 'B', text: '盗窃罪' },
      { key: 'C', text: '诈骗罪' },
      { key: 'D', text: '敲诈勒索罪' }
    ],
    correctAnswer: 'A',
    order: 30,
    published: true
  },
  {
    id: 'q031',
    type: 'single',
    stem: '违反交通运输管理法规，因而发生重大事故，致人重伤、死亡或者使公私财产遭受重大损失的，可能构成什么罪？',
    options: [
      { key: 'A', text: '交通肇事罪' },
      { key: 'B', text: '危险驾驶罪' },
      { key: 'C', text: '故意伤害罪' },
      { key: 'D', text: '寻衅滋事罪' }
    ],
    correctAnswer: 'A',
    order: 31,
    published: true
  },
  {
    id: 'q032',
    type: 'judge',
    stem: '在道路上醉酒驾驶机动车，可能构成危险驾驶罪。',
    options: judgeOptions,
    correctAnswer: 'A',
    order: 32,
    published: true
  },
  {
    id: 'q033',
    type: 'single',
    stem: '提起民事诉讼的原告，通常应当与案件具有什么关系？',
    options: [
      { key: 'A', text: '直接利害关系' },
      { key: 'B', text: '任何关系均可' },
      { key: 'C', text: '必须为亲属关系' },
      { key: 'D', text: '必须为同事关系' }
    ],
    correctAnswer: 'A',
    order: 33,
    published: true
  },
  {
    id: 'q034',
    type: 'single',
    stem: '向人民法院请求保护民事权利的普通诉讼时效期间一般为多少年？',
    options: [
      { key: 'A', text: '一年' },
      { key: 'B', text: '二年' },
      { key: 'C', text: '三年' },
      { key: 'D', text: '五年' }
    ],
    correctAnswer: 'C',
    order: 34,
    published: true
  },
  {
    id: 'q035',
    type: 'single',
    stem: '自权利受到损害之日起，民事诉讼权利受到保护的最长期限一般为多少年？',
    options: [
      { key: 'A', text: '五年' },
      { key: 'B', text: '十年' },
      { key: 'C', text: '十五年' },
      { key: 'D', text: '二十年' }
    ],
    correctAnswer: 'D',
    order: 35,
    published: true
  },
  {
    id: 'q036',
    type: 'judge',
    stem: '民事诉讼中通常遵循“谁主张，谁举证”的基本规则。',
    options: judgeOptions,
    correctAnswer: 'A',
    order: 36,
    published: true
  },
  {
    id: 'q037',
    type: 'judge',
    stem: '我国民事诉讼原则上实行两审终审制度。',
    options: judgeOptions,
    correctAnswer: 'A',
    order: 37,
    published: true
  },
  {
    id: 'q038',
    type: 'judge',
    stem: '经人民调解委员会调解达成的调解协议，依法对当事人具有法律约束力。',
    options: judgeOptions,
    correctAnswer: 'A',
    order: 38,
    published: true
  },
  {
    id: 'q039',
    type: 'single',
    stem: '我国劳动法规定，劳动者每日工作时间一般不超过多少小时？',
    options: [
      { key: 'A', text: '六小时' },
      { key: 'B', text: '八小时' },
      { key: 'C', text: '十小时' },
      { key: 'D', text: '十二小时' }
    ],
    correctAnswer: 'B',
    order: 39,
    published: true
  },
  {
    id: 'q040',
    type: 'judge',
    stem: '建立劳动关系，应当订立书面劳动合同。',
    options: judgeOptions,
    correctAnswer: 'A',
    order: 40,
    published: true
  },
  {
    id: 'q041',
    type: 'single',
    stem: '劳动合同期限三年以上固定期限和无固定期限的，试用期最长不得超过多久？',
    options: [
      { key: 'A', text: '一个月' },
      { key: 'B', text: '二个月' },
      { key: 'C', text: '三个月' },
      { key: 'D', text: '六个月' }
    ],
    correctAnswer: 'D',
    order: 41,
    published: true
  },
  {
    id: 'q042',
    type: 'judge',
    stem: '用人单位在试用期内可以不需要任何理由随时解除劳动合同。',
    options: judgeOptions,
    correctAnswer: 'B',
    order: 42,
    published: true
  },
  {
    id: 'q043',
    type: 'judge',
    stem: '网络购物消费者均可在收到商品后七日内无理由退货，且不受任何法定例外限制。',
    options: judgeOptions,
    correctAnswer: 'B',
    order: 43,
    published: true
  },
  {
    id: 'q044',
    type: 'single',
    stem: '消费者有权了解商品或者服务的真实情况，这项权利通常称为什么权？',
    options: [
      { key: 'A', text: '知情权' },
      { key: 'B', text: '选择权' },
      { key: 'C', text: '公平交易权' },
      { key: 'D', text: '监督权' }
    ],
    correctAnswer: 'A',
    order: 44,
    published: true
  },
  {
    id: 'q045',
    type: 'single',
    stem: '生产不符合食品安全标准的食品，消费者除要求赔偿损失外，还可以依法主张什么赔偿？',
    options: [
      { key: 'A', text: '价款十倍或者损失三倍的惩罚性赔偿' },
      { key: 'B', text: '仅退还价款' },
      { key: 'C', text: '价款一倍赔偿' },
      { key: 'D', text: '没有其他赔偿' }
    ],
    correctAnswer: 'A',
    order: 45,
    published: true
  },
  {
    id: 'q046',
    type: 'judge',
    stem: '饮酒后不得驾驶机动车。',
    options: judgeOptions,
    correctAnswer: 'A',
    order: 46,
    published: true
  },
  {
    id: 'q047',
    type: 'judge',
    stem: '学校、幼儿园的教职员工可以对未成年人实施体罚或者变相体罚。',
    options: judgeOptions,
    correctAnswer: 'B',
    order: 47,
    published: true
  },
  {
    id: 'q048',
    type: 'judge',
    stem: '处理个人信息通常应当取得个人同意，但法律、行政法规另有规定的除外。',
    options: judgeOptions,
    correctAnswer: 'A',
    order: 48,
    published: true
  },
  {
    id: 'q049',
    type: 'single',
    stem: '经济困难公民依法获得无偿法律咨询、代理等服务的制度，通常称为什么？',
    options: [
      { key: 'A', text: '法律援助' },
      { key: 'B', text: '司法鉴定' },
      { key: 'C', text: '行政复议' },
      { key: 'D', text: '人民调解' }
    ],
    correctAnswer: 'A',
    order: 49,
    published: true
  },
  {
    id: 'q050',
    type: 'judge',
    stem: '中华人民共和国公民在法律面前一律平等。',
    options: judgeOptions,
    correctAnswer: 'A',
    order: 50,
    published: true
  }
];

