// www と portfolio を、パスとクエリを保ったまま bodayuma.com へ転送する
export default {
  fetch(request) {
    const url = new URL(request.url);
    return Response.redirect(`https://bodayuma.com${url.pathname}${url.search}`, 301);
  },
};
