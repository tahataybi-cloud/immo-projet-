// A quick puppeteer test to see what happens when we login to the Next.js app
const testRedirect = async () => {
    try {
        const res = await fetch("http://localhost:3000/login");
        console.log("Login page status:", res.status);
    } catch (e) {
        console.error("Fetch err:", e.message);
    }
};
testRedirect();
