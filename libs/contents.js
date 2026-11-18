

//////////////////////////////////////////
$(function(){

	initTopbar();
	initContent();

});

const initTopbar = () =>{
	const $topbar = $(".site_topbar");
	if(!$topbar.length) return;

	const $toggle = $topbar.find(".topbar_toggle");
	const $submenus = $topbar.find(".has_submenu");

	const closeAllSubmenus = () =>{
		$submenus.removeClass("is-open");
		$submenus.find(".submenu_toggle").attr("aria-expanded", "false");
	};

	const closeMenu = () =>{
		$topbar.removeClass("is-open");
		$toggle.attr("aria-expanded", "false").attr("aria-label", "メニューを開く");
		closeAllSubmenus();
	};

	$toggle.on("click", function(e){
		e.stopPropagation();
		const isOpen = $topbar.toggleClass("is-open").hasClass("is-open");
		$toggle
			.attr("aria-expanded", isOpen ? "true" : "false")
			.attr("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
		if(!isOpen){
			closeAllSubmenus();
		}
	});

	$topbar.find(".submenu_toggle").on("click", function(e){
		e.stopPropagation();
		const $parent = $(this).closest(".has_submenu");
		const willOpen = !$parent.hasClass("is-open");
		closeAllSubmenus();
		if(willOpen){
			$parent.addClass("is-open");
			$(this).attr("aria-expanded", "true");
		}
	});

	$topbar.find("a").on("click", function(){
		closeMenu();
	});

	$(document).on("click", function(e){
		if(!$(e.target).closest(".site_topbar").length){
			closeMenu();
		}
	});

	$(document).on("keydown", function(e){
		if(e.key === "Escape"){
			closeMenu();
		}
	});

	$(window).on("resize", function(){
		if(window.innerWidth > 920){
			closeMenu();
		}
	});
};


const initContent = async () =>{

	const xJson = await fetchUpcomingEvents();
	if(!xJson || xJson.length <= 0){
		$("#schedule").hide();

	}else{
		$("#schedule ul > li").remove();

		xJson.forEach(item => {
			const xObj = item.event;
			const xLi = `<li><a href="${xObj.public_url}" target="_blank"><span class="date">${new Date(xObj.starts_at).toLocaleString()}</span><span class="ttl">${xObj.title}</span></a></li>`;

			$("#schedule ul").prepend(xLi);
		});
	}
}

const ACCESS_TOKEN = 'E-sA4pMjtZ8_Ntq-vzba';
const GROUP_NAME = 'coderdojotachikawa';


const fetchUpcomingEvents = async () =>{
	const xToday = new Date().toISOString().split('T')[0];
	const xUrl = `https://api.doorkeeper.jp/groups/coderdojotachikawa/events?since=${xToday}`;
	console.log("get event",xUrl);

	let xResData = null;

	try {
		const response = await fetch(xUrl, {
			method: 'GET',
			headers: {
				'Authorization': `Bearer ${ACCESS_TOKEN}`,
				'Content-Type': 'application/json'
			}
		});

		if (!response.ok) {
			throw new Error(`エラーが発生しました: ${response.status}`);
		}

		xResData = await response.json();

	} catch (error) {
		console.error('取得失敗:', error);

	} finally{
		return xResData;
	}

}

