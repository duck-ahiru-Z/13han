export default async (request, context) => {
  const authHeader = request.headers.get('authorization');

  // Basic認証の情報が送られてきているかチェック
  if (authHeader && authHeader.startsWith('Basic ')) {
    try {
      const base64Credentials = authHeader.split(' ')[1];
      // デコードして「ユーザー名:パスワード」の形にする
      const credentials = atob(base64Credentials);
      // 「:」以降のパスワード部分だけを取り出す
      const password = credentials.substring(credentials.indexOf(':') + 1);

      // パスワードが「13」ならアクセス許可
      if (password === '13') {
        return context.next();
      }
    } catch (error) {
      // もしブラウザから変なデータが送られてきて解読に失敗しても、
      // クラッシュさせずに無視して下の認証画面（401）へ進める
    }
  }

  // 認証失敗時・未入力時はパスワード入力画面を出す
  return new Response('Unauthorized', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Secure Area"',
    },
  });
};