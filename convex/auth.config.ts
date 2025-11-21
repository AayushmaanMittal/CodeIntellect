const domain = process.env.NEXT_PUBLIC_CLERK_FRONTEND_API!;

export default {
  providers: [
    {
      domain,
      applicationID: "convex",
    },
  ],
};
