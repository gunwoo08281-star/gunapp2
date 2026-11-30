// 관리자 비밀번호 해시를 만드는 스크립트입니다.
//   npm run hash-password -- "나만의 긴 비밀번호"
// 출력된 값을 .env.local 의 ADMIN_PASSWORD_HASH 에 넣으세요.
// (따옴표로 감싸야 $ 문자가 환경변수 확장으로 깨지지 않습니다.)
import { randomBytes, scrypt } from "node:crypto";
import { promisify } from "node:util";

const password = process.argv[2];
if (!password || password.length < 10) {
  console.error('사용법: npm run hash-password -- "10자 이상의 비밀번호"');
  process.exit(1);
}

const N = 16384, r = 8, p = 1;
const salt = randomBytes(16);
const hash = await promisify(scrypt)(password, salt, 64, { N, r, p, maxmem: 64 * 1024 * 1024 });
console.log(["scrypt", N, r, p, salt.toString("base64"), hash.toString("base64")].join("$"));
