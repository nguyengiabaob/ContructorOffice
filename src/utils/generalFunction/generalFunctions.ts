import { GetServerSidePropsContext } from "next";

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const { req } = context;
  const host = req.headers.host; // e.g. example.com
  const protocol = req.headers["x-forwarded-proto"] || "http";
  const fullUrl = `${protocol}://${host}${req.url}`;

  return {
    props: { fullUrl },
  };
}
