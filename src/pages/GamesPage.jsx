import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Stack } from "@mui/material";
import { useLanguage } from "../features/localisation/useLanguage";
import TopProvidersIcon from "../components/svg/TopProvidersIcon";
import { Layout } from "../components/Layout";
import { useCommonMediaQueries } from "../features/common_funcs/useCommonMediaQueries";
import { ProvidersListSection } from "../components/providersList/ProvidersListSection";
import { callApiService } from "../utils/Utils";
import { FullGamesList } from "../components/games/FullGamesList";
import { SectionDivider } from "../components/sectionDivider/SectionDivider";
import DivLoading from "../components/DivLoading";

export const GamesPage = ({ categories, liveCategories, crashCategories, contextData, gameType, title }) => {
    const {
        languagePack: {
            pack: {
                argentina: { common: lang },
            },
        },
    } = useLanguage();

    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const [pageName, setPageName] = useState();
    const [providerName, setProviderName] = useState(null);
    const { xxSmallScreen } = useCommonMediaQueries();
    const [gameList, setGameList] = useState([]);
    const [filterCategory, setFilterCategory] = useState({});
    const [isLoadingGames, setIsLoadingGames] = useState(false);
    const [gamesCnt, setGamesCnt] = useState(0);
    const pageCurrent = useRef(0);
    const isLoadingMore = useRef(false);
    

    useEffect(() => {
        const provider = searchParams.get("providerName");
        const pagename = searchParams.get("pageName");
        setProviderName(provider);
        setPageName(pagename);
    }, [location.search]);

    useEffect(() => {
        if (!providerName) return;

        pageCurrent.current = 0;
        setGamesCnt(0);
        setGameList([]);

        let filter = [];
        if (pageName === 'live_casino') {
            filter = liveCategories.filter(item => item.name === providerName);
        }
        else if (pageName === 'crash') {
            filter = crashCategories.filter(item => item.name === providerName);
        } else
            filter = categories.filter(item => item.name === providerName);
        setFilterCategory(filter[0]);
        
        if (!filter[0]) return;
        setIsLoadingGames(true);
        fetchContent(filter[0].id, filter[0].table_name, pageCurrent.current);
    }, [providerName]);

    const fetchContent = (categoryId, tableName, pageNum, pageGroupCode = "default_pages_home") => {
        let pageSize = 30;

        const groupCode = pageGroupCode || pageData.page_group_code;

        let apiUrl = "/games/?page_group_type=categories&page_group_code=" +
            groupCode +
            "&table_name=" +
            tableName +
            "&apigames_category_id=" +
            categoryId +
            "&page=" +
            pageNum +
            "&length=" +
            pageSize;

        callApiService(contextData, "GET", apiUrl,
            (result) => {
                if (result.code === '0') {
                    setGameList(prev => ([...prev, ...result.data]));
                    setGamesCnt(result.data.length);
                }
                
                setIsLoadingGames(false);
            }, null
        );
    };

    const loadMoreContent = () => {

        pageCurrent.current += 1;
        setIsLoadingGames(true);

        if (filterCategory) {
            fetchContent(filterCategory.id, filterCategory.table_name, pageCurrent.current);
        }

        // release lock slightly later (e.g. after a second or after callback)
        setTimeout(() => (isLoadingMore.current = false), 4000);
    };

    return (
        <Layout pageName={providerName ?? title} carouselDisabled>
            <Stack gap={xxSmallScreen ? 3 : 4}>
                {/* <Games onProviderNameChanged={setProviderName} /> */}

                <SectionDivider
                    showLeftRightButtons={false}
                    link={'/' + pageName}
                    title={providerName}
                    icon={contextData.cdnUrl + filterCategory.image_local}
                    customButtonName={lang.returnBackBTN}
                /> 
                {isLoadingGames? (<DivLoading />) : (<FullGamesList games={gameList} contextData={contextData} />)}
                
                {!isLoadingGames && gamesCnt >= 20 && (
                    <div className="games-cards-suspensed_seeMoreWrapper">
                        <a onClick={loadMoreContent}>
                            <button className="button_button button_zeusPrimary button_md">Ver más</button>
                        </a>
                    </div>
                )}

                <ProvidersListSection
                    categories={categories}
                    contextData={contextData}
                    icon={<TopProvidersIcon fontSize="large" fill="#B431AD" />}
                    title={lang.topProviders}
                />
                {/* <TopWins /> */}
            </Stack>
        </Layout>
    );
};

export default GamesPage;