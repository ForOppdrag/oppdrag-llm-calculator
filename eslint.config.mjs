export default [
 {files:['src/**/*.mjs','tests/**/*.mjs'],languageOptions:{ecmaVersion:2024,sourceType:'module',globals:{document:'readonly',Option:'readonly',FormData:'readonly',URL:'readonly',Blob:'readonly',setTimeout:'readonly'}},rules:{'no-undef':'error','no-unused-vars':'error','no-unreachable':'error','no-dupe-keys':'error','no-constant-condition':'error','no-eval':'error','no-implied-eval':'error','no-new-func':'error','no-debugger':'error','no-unsafe-finally':'error','no-fallthrough':'error','no-sparse-arrays':'error','use-isnan':'error','valid-typeof':'error'}}
];
