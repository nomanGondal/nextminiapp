
export default async function aboutpage(params:any){
    const {idslag} =await (params)
    return (
        <div>
            <h1>About Page with Dynamic Slug</h1>
            <p>This is a dynamic about page based on the provided slug.</p>
            <p>Slug: {idslag}</p>
        </div>
    );
}