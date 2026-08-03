import { createRequire } from "node:module";
import path from "node:path";
import type { NextConfig } from "next";

const require = createRequire(import.meta.url);

// design-qa-bridge 익스텐션이 요소를 소스 위치로 특정할 수 있게
// JSX 호스트 요소에 data-source / data-component를 주입한다.
const loaderPath = require.resolve("design-qa-loader");

// PoC는 항상 켠다. 실제 서비스에서는 dev/staging/production 환경이 따로 분리되므로,
// preview 환경의 빌드 설정에서만 이 로더를 등록하면 된다.
const designQaEnabled = true;

const nextConfig: NextConfig = {
  ...(designQaEnabled && {
    turbopack: {
      root: path.join(import.meta.dirname, ".."),
      // 파일명 기준 매칭. 로더가 node_modules를 자체적으로 건너뛴다.
      rules: {
        "*.tsx": {
          loaders: [{ loader: loaderPath, options: {} }],
        },
        "*.jsx": {
          loaders: [{ loader: loaderPath, options: {} }],
        },
      },
    },
  }),
};

export default nextConfig;
