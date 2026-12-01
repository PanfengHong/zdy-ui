export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'docs', 'style', 'refactor', 'perf', 'test', 'build', 'ci', 'chore', 'revert']
    ],
    // 项目使用中文提交标题，关闭英文大小写约束。
    'subject-case': [0],
    'header-max-length': [2, 'always', 100]
  }
};
