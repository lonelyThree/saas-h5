<template>
    <div class="main-content vote"
        :style="{ '--theme-color': themeColor, '--font-color': fontColor, '--theme-color-rgba': themeColor + '4d' }">
        <van-swipe :autoplay="3000" lazy-render class="top-swipe">
            <van-swipe-item v-for="url in info.imgs" :key="url">
                <div>
                    <img :src="url" />
                </div>

            </van-swipe-item>
        </van-swipe>
        <div class="title-div">
            {{ info.title }}
        </div>
        <div class="desc-div">
            <div class="num-div-div" flex="dir:left cross:center" v-if="info.vote_type == 1">
                <div class="num-div">
                    <div class="num">{{ info.user_total || '--' }}</div>
                    <div>参与选手</div>
                </div>
                <div class="num-div">
                    <div class="num">{{ info.vote_total || '--' }}</div>
                    <div>累计票数</div>
                </div>
                <div class="num-div">
                    <div class="num"> {{ info.view || '--' }}</div>
                    <div>访问量</div>
                </div>
            </div>
            <van-count-down :time="time">

                <template #default="timeData">
                    距离活动结束还有：
                    <!-- 天数通常可能很大，建议不强制补零，或者至少允许超过2位 -->
    <span>{{ String(timeData.days).padStart(2, '0') }}</span>天
    
    <!-- 时、分、秒固定两位，不足补零 -->
    <span>{{ String(timeData.hours).padStart(2, '0') }}</span>时
    <span>{{ String(timeData.minutes).padStart(2, '0') }}</span>分
    <span>{{ String(timeData.seconds).padStart(2, '0') }}</span>秒
                </template>

            </van-count-down>
        </div>

        <div v-if="info.number_type == 1 || info.rank_type == 1">
            <van-search v-model="selKeyword" show-action shape="round" class="search-wrap"
                placeholder="请输入选手名称/编号查询">
                <template #action>
                    <div @click="onSearch">搜索</div>
                </template>
            </van-search>
        </div>
        <div class="class-tab">
            <div :class="tabSelIndex == 1 ? 'active' : ''" v-if="info.number_type == 1" @click="selectTab(1)">编号排序</div>
            <div :class="tabSelIndex == 2 ? 'active' : ''" v-if="info.rank_type == 1" @click="selectTab(2)">排行榜</div>
            <div :class="tabSelIndex == 3 ? 'active' : ''" @click="selectTab(3)">规则详情</div>
        </div>
        <van-list v-model:loading="loading" :finished="finished" v-model:error="error" error-text="请求失败，点击重新加载"
            finished-text="没有更多了~" style="flex-direction: column;" @load="onLoad" :immediate-check="false" v-if="tabSelIndex == 1">
            <div class="vote-user-item-card" v-for="(item, index) in list" :key="index" @click="goClick(item)">
                <div flex="dir:left main:center cross:top">
                    <div class="left-div" flex="dir:top main:left cross:top ">
                        <div class="user-div" flex="dir:left main:left  cross:center">
                            <img class="vote-avatar" :src="item.avatar" />
                            <div flex="dir:top main:center cross:top">
                                <div class="user-nickname"> {{ item.nickname }}</div>
                                <div class="user-chain-name" v-if="item.chainName">{{ item.chainName }}</div>
                                <div class="user-chain-name" v-else-if="item.business_name">{{ item.business_name }}</div>
                                <div class="user-chain-name" v-else-if="item.clinic_name">{{ item.clinic_name }}</div>
                            </div>
                        </div>
                        <img class="vote-img" :src="item.imgs" v-if="item.imgs" />
                        <img class="vote-img" :src="item.avatar" v-else />

                    </div>

                    <div class="right-div">
                        <van-text-ellipsis rows="1" class="vote-name" :content="item.vote_name" />
                        <van-text-ellipsis rows="3" class="vote-info" :content="item.info" />
                        <div flex="dir:left main:justify cross:center">
                            <div class="vote-num"  v-if="info.vote_type == 1">{{ item.display_vote_num }}票</div>

                            <div class="vote-num"  v-else-if="item.display_vote_num">  {{ item.display_vote_num }}分</div>
                            <div class="vote-num"  v-else>--</div>
                            <div class="vote-award-badge" v-if="item.award_name">{{ item.award_name }}</div>
                            <div class="vote-btn vote-click disable" v-if="item.has_voted && !item.can_vote">已投票</div>
                            <div class="vote-btn vote-click disable" v-else-if="item.vote_op_type == 3 && !item.can_vote">暂不可投</div>
                            <div class="vote-btn vote-click" @click.stop="voteVoteClick(item)" v-else-if="info.vote_type == 1 && info.vote_vote_status == 1 && item.can_vote">立即投票</div>

                        </div>
                    </div>
                </div>
                <div class="vote-index-div">{{ item.vote_index }}号</div>
            </div>
            <van-empty v-if="list.length === 0" description="暂无选手">
                <div class="vote-btn" v-if="info.vote_status == 1" @click.stop="voteClick">{{ info.btn_name }}</div>
            </van-empty>
        </van-list>
        <van-list v-model:loading="loadingNum" :finished="finishedNum" v-model:error="errorNum" error-text="请求失败，点击重新加载"
            finished-text="没有更多了~" style="flex-direction: column;" @load="onLoadNum"  :immediate-check="false" v-else-if="tabSelIndex == 2">
           <div class="vote-user-item-card" v-for="(item, index) in listNum" :key="index" @click="goClick(item)">
                <div flex="dir:left main:center cross:top">
                    <div class="left-div" flex="dir:top main:left cross:top ">
                        <div class="user-div" flex="dir:left main:left  cross:center">
                            <img class="vote-avatar" :src="item.avatar" />
                            <div flex="dir:top main:center cross:top">
                                <div class="user-nickname"> {{ item.nickname }}</div>
                                <div class="user-chain-name" v-if="item.chainName">{{ item.chainName }}</div>
                                <div class="user-chain-name" v-else-if="item.business_name">{{ item.business_name }}</div>
                                <div class="user-chain-name" v-else-if="item.clinic_name">{{ item.clinic_name }}</div>
                            </div>
                        </div>
                        <img class="vote-img" :src="item.imgs" v-if="item.imgs" />
                        <img class="vote-img" :src="item.avatar" v-else />
                    </div>

                    <div class="right-div">
                        <van-text-ellipsis rows="1" class="vote-name" :content="item.vote_name" />
                        <van-text-ellipsis rows="3" class="vote-info" :content="item.info" />
                        <div flex="dir:left main:justify cross:center">
                           <div class="vote-num"  v-if="info.vote_type == 1">{{ item.display_vote_num }}票</div>
                            <div class="vote-num"  v-else-if="item.display_vote_num">  {{ item.display_vote_num }}分</div>
                            <div class="vote-num"  v-else>--</div>
                            <div class="vote-award-badge" v-if="item.award_name">{{ item.award_name }}</div>
                            <div class="vote-btn vote-click disable" v-if="item.has_voted && !item.can_vote">已投票</div>
                            <div class="vote-btn vote-click disable" v-else-if="item.vote_op_type == 3 && !item.can_vote">暂不可投</div>
                            <div class="vote-btn vote-click" @click.stop="voteVoteClick(item)" v-else-if="info.vote_type == 1 && info.vote_vote_status == 1 && item.can_vote">立即投票</div>

                        </div>
                    </div>
                </div>
                <div class="vote-index-div">{{ item.vote_index }}号</div>
            </div>
            <van-empty v-if="listNum.length === 0" description="暂无选手"> 
                <div class="vote-btn" @click.stop="voteClick" v-if="info.vote_user_id">我的案例</div>
                <div class="vote-btn" v-else-if="info.vote_status == 1" @click="voteClick">{{ info.btn_name }}</div>
            </van-empty>
        </van-list>
        <div class="content" v-html="info.content" v-else></div>

        <div class="fixed-bottom fixed-textarea">
            <div class="div-bottom" flex="dir:left cross:center">
                <div class="vote-btn" @click.stop="goMineClick" v-if="info.vote_user_id">我的案例</div>
                <div class="vote-btn" @click.stop="voteClick" v-else-if="info.vote_status == 1">{{ info.btn_name }}</div>
                <div class="vote-btn btn-default" @click.stop="shareClick" v-if="info.desc"><van-icon name="share-o" />分享当前活动</div>
            </div>

        </div>
    </div>


    <van-popup v-model:show="showNoStartPop" class="red-packet-pop" :close-on-click-overlay="false">
        <img :src="noStartImg" />
    </van-popup>

     <van-overlay :show="showGuide" @click="showGuide = false">
      <img class="guide-img" src="../../assets/img/guide.png">
</van-overlay>

</template>


<script lang="ts" setup>

import { onMounted, onBeforeUnmount, ref, getCurrentInstance, nextTick } from "vue"

import { useRouter } from 'vue-router'
import { showToast, setToastDefaultOptions, showDialog } from "vant";


import { activityInfoStatus } from '@/constants/ActivityInfoStatus'
import { setQrSession } from '@/js/utils/qrSession';
// import CommentList from '@/components/comment/CommentList.vue'
// import CommentInput from '@/components/comment/CommentInput.vue'
import { initWechatShare, setShareConfig } from '../../js/wechatShare';

const { currentRoute } = useRouter();
const route = currentRoute.value;
const router = useRouter()

const { proxy } = getCurrentInstance()



let info = ref({
    vote_type: 0,
    number_type: 2,
    rank_type: 2,
    vote_status: 2,
    btn_name: '我要报名',
    desc: '',
    content: '',
    imgs: [],
    title: '',
    font_color: '',
    theme_color: '',
    user_total: 0,
    vote_total: 0,
    view: 0,
    vote_user_id: '',
    vote_vote_status: 2,
})

const aid = ref('')
let uid = ''


const showNoStartPop = ref(false)
const noStartImg = ref("")


const down = ref(10)
const isShowSendBtn = ref(false)
let InterValObj = 0




const themeColor = ref('#FF814D')
const fontColor = ref('#333333')
const time = ref(-30 * 60 * 60 * 1000)
const tabSelIndex = ref(3)


const showGuide = ref(false)
const isInitShare = ref(false)

function selectTab(index) {
    tabSelIndex.value = index
    if (index == 1 && list.value.length == 0 && finished.value == false) {
        getList(1)
    }
    if (index == 2 && listNum.value.length == 0 && finishedNum.value == false) {
        getList(2)
    }
}

const loading = ref(false)
const finished = ref(false)
const error = ref(false)
const page = ref(1)
const loadingNum = ref(false)
const finishedNum = ref(false)
const errorNum = ref(false)
const listFetching = ref(false)
const listNumFetching = ref(false)
const listToken = ref(0)
const listNumToken = ref(0)
const voteLoading = ref(false)
const pageNum = ref(1)
const selKeyword = ref("")

const list = ref([])
const listNum = ref([])



setToastDefaultOptions({ duration: 2000 });

function voteVoteClick(item) {
    if (voteLoading.value || !item.can_vote) {
        return
    }
    voteLoading.value = true
    proxy.$axios.post(proxy.$config.domain + 'Vote/VoteLike?vote_id=' + aid.value + '&id=' + item.id).then(response => {
        if (response.data.code === 200) {
            item.display_vote_num = (item.display_vote_num || 0) + 1
            item.has_voted = true
            if (item.vote_remain > 1) {
                item.vote_remain = item.vote_remain - 1
            } else {
                item.vote_remain = 0
                item.can_vote = false
                item.vote_op_type = 3
            }
            // 单选模式下投过任意案例后，两个列表中的其他案例都不可再投
            if ((info.value.vote_select_type || 1) == 1) {
                for (const arr of [list.value, listNum.value]) {
                    for (const other of arr) {
                        if (other !== item) {
                            other.can_vote = false
                            other.vote_remain = 0
                            other.vote_op_type = 3
                        }
                    }
                }
            }
            showToast(response.data.msg || '投票成功');
        } else {
            showToast(response.data.msg ? response.data.msg : '请求失败');
        }
    })
        .catch(error => {
            showToast('投票失败');
        })
        .finally(() => {
            voteLoading.value = false
        });
}

function goMineClick() {
    if (info.value.vote_user_id) {
        router.replace({ name: 'VoteDetail', query: { vote_id: aid.value, id : info.value.vote_user_id } })
    } else {
        voteClick()
    }
}

function goClick(item) {
    router.replace({ name: 'VoteDetail', query: { vote_id: aid.value, id : item.id } })
}

function onLoad() {
    getList(1)

}

function onLoadNum() {
    getList(2)
}

function onSearch() {
    let targetTab = tabSelIndex.value
    if (targetTab == 3) {
        if (info.value.number_type == 1) {
            targetTab = 1
        } else if (info.value.rank_type == 1) {
            targetTab = 2
        } else {
            return
        }
    }

    listToken.value++
    listNumToken.value++
    listFetching.value = false
    listNumFetching.value = false
    loading.value = false
    loadingNum.value = false
    finished.value = false
    finishedNum.value = false
    error.value = false
    errorNum.value = false
    list.value = []
    listNum.value = []
    page.value = 1
    pageNum.value = 1
    tabSelIndex.value = targetTab
    getList(targetTab)
}

function getList(sort) {
    if (sort == 1 ? listFetching.value : listNumFetching.value) {
        return
    }
    if (sort == 1) {
        listFetching.value = true
    } else {
        listNumFetching.value = true
    }

    const token = sort == 1 ? ++listToken.value : ++listNumToken.value
    const reqPage = sort == 1 ? page.value : pageNum.value

    proxy.$axios.get(proxy.$config.domain + 'Vote/UserList?voteId=' + aid.value + '&page=' + reqPage + '&limit=10&sort=' + sort + '&keyword=' + selKeyword.value).then(response => {
        if (token !== (sort == 1 ? listToken.value : listNumToken.value)) {
            return
        }
        if (response.data.code === 200) {
            const arr = Array.isArray(response.data.data) ? response.data.data : []
            if (sort == 1) {
                if (reqPage == 1) {
                    list.value = arr
                } else {
                    let dlist = Array.isArray(list.value) ? list.value : []
                    list.value = dlist.concat(arr)
                }
                page.value = reqPage + 1
                if (arr.length < 10) {
                    finished.value = true
                }
            } else {
                if (reqPage == 1) {
                    listNum.value = []
                }
                pageNum.value = reqPage + 1
                if (arr.length > 0) {
                    let dlist = Array.isArray(listNum.value) ? listNum.value : []
                    listNum.value = dlist.concat(arr)
                }
                if (arr.length < 10) {
                    finishedNum.value = true
                }
            }
        } else {
            if (sort == 1) {
                error.value = true
            } else {
                errorNum.value = true
            }
        }
    }).catch(e => {
        if (token !== (sort == 1 ? listToken.value : listNumToken.value)) {
            return
        }
        if (sort == 1) {
            error.value = true
        } else {
            errorNum.value = true
        }
    }).finally(() => {
        if (token !== (sort == 1 ? listToken.value : listNumToken.value)) {
            return
        }
        if (sort == 1) {
            listFetching.value = false
            loading.value = false
        } else {
            listNumFetching.value = false
            loadingNum.value = false
        }
    })
}

function voteClick() {
    router.replace({
        name: 'VoteReg', query: {
            id: aid.value,
            type: 1,
        }
    })
}


async function shareClick() {
    try {
        const isWeixin = /micromessenger/i.test(navigator.userAgent);
        // 非微信：直接走兜底
        if (!isWeixin || isInitShare.value) {
          showGuide.value = true;
          return;
        }
        await initWechatShare(proxy, window.location.href.split('#')[0]);

        let href = window.location.href
        if (href.indexOf('user_token=') > -1) {
          href = href.replace(/user_token=[^&]*/g, '')
        }

        setShareConfig({
          title: info.value.title,
          desc: info.value.desc,
          link:  href,
          imgUrl: (info.value.imgs || [])[0] || '',
          success: () => {
            showGuide.value = true;
          },
          fail: (err) => {
            showGuide.value = true;
          }
        });
        isInitShare.value = true;
      } catch (error) {
        showGuide.value = true;
      }
}

function getActivity(adcode) {

    proxy.$axios.get(proxy.$config.domain + 'Vote/Info?id=' + aid.value + '&uuid=' + uid + '&adcode=' + adcode).then(response => {
        // console.log(response)
        if (response.data.code === 200) {
            const d = response.data.data
            if (d.title) {
                document.title = d.title
            }
            if (d.status == activityInfoStatus.ActivityInfoStatusMobile) {
                let dialogMessage = '注册认证成功后才能参加活动哦'
                let dialogConfirmButtonText = '去注册认证'
                if (d.auth_type != 1) {
                    dialogMessage = '注册后才能参加活动哦'
                    dialogConfirmButtonText = '去注册'

                }
                showDialog({
                    message: dialogMessage,
                    confirmButtonText: dialogConfirmButtonText,
                }).then(() => {
                    router.replace({
                        name: 'UserReg', query: {
                            id: aid.value, page: 'VoteVote',
                            auth_type: d.auth_type
                        }
                    })
                });

                return
            } else if (d.status == activityInfoStatus.ActivityInfoStatusAuth) {
                showDialog({
                    message: '认证成功后才能参加活动哦',
                    confirmButtonText: '去个人中心',
                }).then(() => {
                    router.replace({ name: 'UserMine', query: { id: aid.value, page: 'VoteVote' } })
                });

                return
            } else if (d.status == activityInfoStatus.ActivityInfoStatusNeedInfo) {
                showDialog({
                    message: '请完善注册信息',
                    confirmButtonText: '去完善',
                }).then(() => {
                    router.replace({ name: 'UserReg', query: { id: aid.value, page: 'VoteVote', auth_type: d.auth_type } })
                });

                return
            } else if (d.status == activityInfoStatus.ActivityInfoStatusLimitAuth) {
                showDialog({
                    message: d.tip_img,
                    showConfirmButton: false,
                })

                return
            } else if (d.status == 3 || d.status == 5 || d.status == 6) {
                showNoStartPop.value = true
                noStartImg.value = d.tip_img
            } else {
            }

            info.value = d

            // down.value = d.standard_times
            // getJsTicket()
            // if(d.is_upload) {
            //     resetInterValObj()
            // }
            var end = new Date(d.vote_end_time).getTime();
            var start = new Date().getTime();
            time.value = (end - start)
            if (info.value?.number_type == 1) {
                tabSelIndex.value = 1
                getList(1)
            }
            if (tabSelIndex.value != 1 && info.value?.rank_type == 1) {
                tabSelIndex.value = 2
                getList(2)
            }

            if (info.value?.font_color && info.value?.theme_color) {
                fontColor.value = info.value.font_color
                themeColor.value = info.value.theme_color
            }

            

        } else {
            router.replace({ path: '/404', query: { msg: response.data.msg ? response.data.msg : '网络连接错误，请刷新重试' } })
        }
    })
        .catch(error => {

            console.log(error)
        });
}


function showGeoPosition(position) {
    // console.log(position, "showGeoPosition=====")
    getActivity(position.adcode)
    // getJsTicket()
};

function showGeoErr() {
    // alert('定位失败')
    router.replace({ path: '/404', query: { msg: '获取位置失败' } })
};

function GetGeo() {
    var geolocation = new qq.maps.Geolocation('SZOBZ-HGB3J-UZWF6-DJFLD-6YX7F-FGFRR', 'saas')
    // 获取位置信息, ip定位， 非精确定位
    geolocation.getIpLocation(showGeoPosition, showGeoErr)
}


onMounted(() => {


    let id = route.query.id
    if (id && typeof id === 'string') {
        aid.value = id
    }

    if (aid.value == "") {
        router.replace({ path: '/404', query: { msg: '活动不存在' } })
        return
    }

    let uuid = route.query.uuid
    if (uuid && typeof uuid === 'string') {
        uid = uuid
    }


    if (route.query.type == 'loc') {
        GetGeo()
    } else {
        getActivity('')
    }

    let ctid = route.query.ctid
    if (ctid && typeof ctid === 'string') {
        // 在任何页面获取到邀请码时
        setQrSession(ctid, 'vote', aid.value, proxy.$config.appKey);

    }

})

onBeforeUnmount(() => {

})
</script>

<style lang="scss" scoped>
.main-content.vote {

    background: #f7f7f7;
    background-color: #f7f7f7;
   padding-bottom: 3rem;

    .title-div {
        margin: 0.4rem;
        font-size: 0.49rem;
        font-weight: bold;
        color: var(--font-color);
        line-height: 1.5;
        text-align: center;
    }

    .desc-div {
        margin: 0.270rem;
        padding: 0.3rem;
        background: #FFFFFF;
        box-shadow: 0rem 0rem 0.1rem 0rem rgb(255, 255, 255);
        border-radius: 0.15rem;
        text-align: center;
        font-size: 0.33rem;
        line-height: 1.5;
        color: var(--font-color);

        span {
            color: var(--theme-color);

        }

        .num-div-div {
            font-size: 0.39rem;
            padding-bottom: 0.3rem;
            border-bottom: 1px solid #f1f1f1;
            margin-bottom: 0.3rem;

            .num-div {
                width: 33%;

                .num {
                    font-size: 0.49rem;
                    font-weight: bold;
                    color: var(--theme-color);
                }
            }


        }
    }

    .class-tab {
        margin: 0.270rem;
        display: flex;
        justify-content: space-around;
        // width: 100%;
        height: 1.2rem;
        line-height: 1.2rem;
        // line-height: 1.5;
        font-size: 0.39rem;
        color: var(--font-color);
        background: #fff;
        justify-items: center;
        align-items: center;
        font-weight: bold;
    }

    .class-tab div {
        /*height: 100%;*/
        position: relative;
        height: 100%;
        display: flex;
        align-items: center;
    }

    .class-tab .active {
        color: var(--theme-color);
        border-bottom: 4px solid var(--theme-color);
    }


    .content {
        margin: 0.270rem;
        background: #FFFFFF;
        padding: 0.2rem 0.270rem;

        font-size: 0.37rem;
        color: var(--font-color);
        line-height: 0.65rem;
    }

    .vote-award-badge {
        max-width: 3.7rem;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        border-radius: 0.2rem;
        padding: 0 0.2rem;
        background: var(--theme-color-rgba);
        color: var(--theme-color);
        font-size: 0.34rem;
        line-height: 0.8rem;
    }

    .vote-btn {
        background: var(--theme-color-rgba);
        width: 3.7rem;
        border-radius: 0.2rem;
        color: var(--theme-color);
        font-size: 0.37rem;
        height: 1.1rem;
        line-height: 1.1rem;
        text-align: center;
    }


    .desc-img {
        margin: 0.5rem;
        width: 9rem;
    }

    .img-bg {
        width: 10rem;
        // height: 5rem;
        background: #12CB7B32;
        // margin-top: -2rem;


        padding-bottom: 2rem;
    }

    .vote-user-item-card {
        margin: 0 0.27rem 0.3rem;
        background: #FFFFFF;
        box-shadow: 0rem 0rem 6px 0rem rgba(154, 172, 191, 0.4);
        border-radius: 0.16rem;
        position: relative;
        padding: .27rem;

        .user-div {
            flex: 1;
            margin-bottom: 0.2rem;

            .vote-avatar {
                width: 0.4rem;
                height: 0.4rem;
                border-radius: 50%;
                margin-right: 0.08rem;
            }

            .user-nickname {
                font-size: 0.2rem;
                color: #000000;
                height: 0.2rem;
            }

            .user-chain-name {
                margin-top: 0.08rem;
                font-size: 0.16rem;
                color: #999999;
                height: 0.2rem;
                max-width: 1.6rem;
                text-overflow: ellipsis;
                white-space: nowrap;
                overflow: hidden;
            }

        }

        .vote-index-div {
            position: absolute;
            left: 0;
            top: 0;
            font-size: 0.35rem;
            color: #fff;
            background: rgba(0, 0, 0, .25);
            min-width: 0.6rem;
            height: 0.7rem;
            padding: 0 .25rem;
            text-align: center;
            line-height: 0.7rem;
            border-radius: 0.16rem 0 0.21rem;
        }

        .vote-img {
            width: 2.43rem;
            height: 2.43rem;
        }

        .right-div {
            text-align: left;
            flex: 1;
            margin-left: 0.5rem;

            .vote-name {
                font-weight: 500;
                font-size: 0.39rem;
                color: #000000;
                height: 0.4rem;
                line-height: 0.4rem;

            }

            .vote-info {
                margin-top: 0.2rem;
                height: 1.48rem;
                line-height: 0.49rem;
                font-size: 0.37rem;
                color: #000000;
                // max-width: 5.2rem;
            }

            .vote-num {
                font-size: 0.39rem;
                color: var(--theme-color);
                line-height: 0.8rem;
    margin-top: 0.3rem;
            }

            .vote-btn {
                margin-top: 0.3rem;
                width: 2rem;
                height: .8rem;
                font-size: 0.37rem;
                line-height: .8rem;
                color: var(--theme-color);
            }
        }

        .status-icon {
            width: 0.5rem;
            margin-right: 0.2rem;
        }

        .status-icon.fail {
            width: 1.08rem;
            // margin-right: 0.5rem;
        }

        .awiting-div {
            font-weight: bold;
            font-size: 0.37rem;
            color: #139EFF;
        }

        .money-div {
            font-family: Gilroy;
            font-weight: bold;
            font-size: 0.48rem;
            color: #FE8E09;
        }
    }

    .fixed-bottom {
        position: fixed;
        bottom: 0;
        width: 100%;
        width: 10rem;
        height: 1.44rem;
        background: #FFFFFF;
        box-shadow: 0rem 0rem 0.1rem 0rem rgb(215, 215, 215);
        border-radius: 0.05rem 0.05rem 0rem 0rem;


        line-height: 1.44rem;

        font-size: 0.4rem;
        // font-family: PingFang SC;
        // font-weight: 500;
        color: #333333;

        .div-bottom {
            margin: 0.17rem 0.5rem;
            gap: 0.5rem;

            .vote-btn {
                flex: 1;
            }

            .vote-btn.btn-default {
                color: #FFFFFF;
                background: var(--theme-color);
            }

        }




    }

}

.red-packet-pop {
    background-color: transparent;
    padding-bottom: 2rem;
    max-width: 100%;

}
</style>