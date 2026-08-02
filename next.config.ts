import { createRequire } from "node:module";
import path from "node:path";
import type { NextConfig } from "next";

const require = createRequire(import.meta.url);

// design-qa-bridge 익스텐션이 요소를 소스 위치로 특정할 수 있게
// JSX 호스트 요소에 data-source / data-component를 주입한다.
const loaderPath = require.resolve("design-qa-loader");

// dev이거나, preview 빌드에서 명시적으로 켠 경우에만 활성화
const designQaEnabled =
  process.env.NODE_ENV !== "production" || process.env.DESIGN_QA === "1";

const nextConfig: NextConfig = {
  ...(designQaEnabled && {
    turbopack: {
      // 로더를 로컬 링크(../design-qa-bridge/loader)로 쓰는 PoC 구성이라,
      // 프로젝트 루트 밖 파일을 resolve할 수 있도록 root를 상위로 올린다.
      // npm 배포본(node_modules)을 쓰면 이 설정은 필요 없다.
      root: path.join(import.meta.dirname, ".."),
      // 파일명 기준 매칭. 로더가 node_modules를 자체적으로 건너뛴다.
      rules: {
        "*.{tsx,jsx}": {
          loaders: [{ loader: loaderPath, options: {} }],
        },
      },
    },
  }),
};

export default nextConfig;
