
function displaypost(infos) {
    let postContainer = document.getElementById('post-container');
    postContainer.innerHTML = '';

    infos.forEach(inf => {
        let post = document.createElement('div');
        post.className = "bg-[#F3F3F5] rounded-3xl lg:p-9 p-3  max-w-3xl flex lg:gap-4 gap-2 lg:mb-6 mb-2"

        post.innerHTML = `<div class=" relative w-20 lg:h-20 rounded-xl">
                         <img src="${inf.image}" class="rounded" alt="">
                         <div id="${inf.id}" class="w-4 h-4  rounded-full absolute -top-1.5 -right-1.5"></div>
                     </div>
    
                     <div>
                         <div class="inter text-xs text-[#12132DCC] font-medium flex gap-5 mb-3">
                             <p>#${inf.category}</p>
                             <p>Author : ${inf.author.name}</p>
                         </div>
                         <h3 class="text-xl font-bold mb-4">${inf.title}</h3>
                         <p class="inter text-[#12132D99] text-base font-normal mb-5">${inf.description}</p>
                         <hr class="border border-dashed border-[#12132D40]">
                         <div class="mt-5 flex justify-between">
                             <div class="flex gap-6 inter text-[#12132D99] text-base">
                                 <div class="flex gap-3"><img src="images/tabler-icon-message-2.svg" alt="">
                                     <p>${inf.comment_count}</p>
                                 </div>
                                 <div class="flex gap-3"><img src="images/tabler-icon-eye.svg" alt="">
                                     <p>${inf.view_count}</p>
                                 </div>
                                 <div class="flex gap-3"><img src="images/tabler-icon-clock-hour-9.svg" alt="">
                                     <p><span>${inf.posted_time}</span> min</p>
                                 </div>
                             </div>
    
                             <button onclick='addMark("${inf.title}", ${inf.view_count})'><img src="images/email 1.svg" alt=""></button>
    
                         </div>
                     </div>`

        //  post.classList.add('bg-[#F3F3F5]', 'rounded-3xl', 'lg:p-9 ','p-3 ',' max-w-3xl', 'flex',' lg:gap-4',' gap-2');
        postContainer.appendChild(post);


        let act = document.getElementById(inf.id);
        if (inf.isActive) {
            act.classList.add('bg-green-500');
        } else {
            act.classList.add('bg-red-500');
        }

    });

    document.getElementById('loadSpinner').classList.add('hidden')


    console.log(infos);

}

function addMark(a,b) {
    let markContainer = document.getElementById('mark');
    let marko = document.createElement('div');
    marko.innerHTML = `
    <h4 class="text-base/6 font-semibold">${a}</h4>
                        <div class="flex items-center ">
                            <img src="images/tabler-icon-eye.svg" alt="">
                            <h5 class="text-[#12132D99] inter mr-6">${b}</h5>
                        </div>`
    marko.className="flex justify-between  bg-[#FFFFFF]  p-3 rounded-2xl mb-2";
    markContainer.appendChild(marko);

    let totalMark = document.getElementById('tot');
    totalMark.innerText = markContainer.children.length;


}

const loadpost = async (searchText) => {
    let res = await fetch(`https://openapi.programming-hero.com/api/retro-forum/posts`);
    let data = await res.json();
    displaypost(data.posts);



}

const loadSearchpost = async (searchText) => {
    let res = await fetch(`https://openapi.programming-hero.com/api/retro-forum/posts?category=${searchText}`);
    let data = await res.json();
    displaypost(data.posts);



}




const displayLatestPost = async (params) =>{

    let response = await fetch('https://openapi.programming-hero.com/api/retro-forum/latest-posts');
    let dat = await response.json();
    console.log(dat)

    let latestContainer = document.getElementById('latest');
    latestContainer.innerText = ''

    dat.forEach(thisone => {
        let latestPost = document.createElement('div');
        latestPost.className = "card bg-base-100  shadow-sm border border-[#12132D26] m-2 rounded-2xl"
         latestPost.innerHTML=`
                <figure class="px-6 pt-6">
                    <img src="${thisone.cover_image}" alt="Shoes"
                        class="rounded-xl" />
                </figure>
                <div class="card-body ">
                    <div class="flex gap-1 items-center">
                        <img src="images/Frame date.svg" alt="">
                        <p class="text-[#12132D99]">${thisone.author.posted_date?thisone.author.posted_date:'No publish date'}</p>
                    </div>

                    <h2 class="card-title text-lg font-bold ">${thisone.title}</h2>
                    <p class="text-[#12132D99] text-base">${thisone.description}</p>
                    
                    <div class="flex gap-5">
                        <img class="rounded-full w-11 h-11" src="${thisone.profile_image}" alt="">
                        <div>
                            <h5 class="font-bold text-base/6">${thisone.author.name }</h5>
                            <p class="text-[#12132D99] text-sm ">${thisone.author.designation?thisone.author.designation:'Unknown'}</p>
                        </div>
                    </div>
                </div>
    `    
    latestContainer.appendChild(latestPost);
    });

    

   
}


function handleSearch() {
    document.getElementById('loadSpinner').classList.remove('hidden');
    let searchText = document.getElementById('Search').value;
    console.log(searchText)
    loadSearchpost(searchText);
    
}



displayLatestPost();


loadpost();