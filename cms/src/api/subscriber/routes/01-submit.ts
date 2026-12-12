// auth: false because the controller checks SUBSCRIBE_SECRET itself
export default {
  routes: [
    {
      method: 'POST',
      path: '/subscribers/submit',
      handler: 'subscriber.submit',
      config: { auth: false, policies: [], middlewares: [] },
    },
  ],
};
