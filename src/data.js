// 需求卡片的数据。真实系统里这些是后端接口返回的，这里先写死，方便演练。
export const cards = [
  {
    id: 'REQ-101',
    title: '登录页增加企业微信扫码入口',
    owner: '张野',
    due: '2026-11-27',
    status: '进行中',
  },
  {
    id: 'BUG-207',
    title: '看板列宽在 13 寸屏被挤压',
    owner: '陈默',
    due: '2026-11-26',
    status: '进行中',
  },
  {
    id: 'REQ-104',
    title: '工时填报支持按周汇总',
    owner: '陈默',
    due: '2026-11-29',
    status: '待处理',
  },
  {
    id: 'REQ-110',
    title: '缺陷列表增加严重程度筛选',
    owner: '李蔓',
    due: null,
    status: '待处理',
  },
  {
    id: 'REQ-102',
    title: '需求卡片支持批量导出',
    owner: '李蔓',
    due: '2026-12-05',
    status: '待处理',
  },
  {
    id: 'REQ-098',
    title: '迭代燃尽图增加预估线',
    owner: '张野',
    due: '2026-11-20',
    status: '已完成',
  },
];

export const statuses = ['待处理', '进行中', '已完成'];
