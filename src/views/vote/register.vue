<template>
    <div class="main-content vote-reg">
        <!-- <div v-if="regVoteInfo.name_type == 1 || regVoteInfo.name_type == 2"> -->
            <!-- 案例名称 -->
            <!-- <van-cell-group >
                <van-field v-model="voteInfo.name" label="案例名称" placeholder="请输入内容">
                    <template #right-icon>
                        <span class="field-tip required">{{ regVoteInfo.name_type == 1 ? '必填' : '选填' }}/公开</span>
                    </template>
                </van-field>
            </van-cell-group>
        </div>
        <div v-if="regVoteInfo.info_type == 1 || regVoteInfo.info_type == 2"> -->

            <!-- 案例描述 -->
            <!-- <van-cell-group>
                <van-cell title="案例说明">
                    <template #right-icon>
                        <span class="field-tip required">{{ regVoteInfo.info_type == 1 ? '必填' : '选填' }}/公开</span>
                    </template>
                </van-cell>
                <van-field v-model="voteInfo.info" label="" type="textarea" rows="4" autosize placeholder="请输入内容，不限数字">
                </van-field>
            </van-cell-group>

        </div>
        <div v-if="regVoteInfo.img_type == 1 || regVoteInfo.img_type == 2"> -->

            <!-- 上传图片 -->
            <!-- <van-cell-group>
                <van-cell title="案例图片">
                    <template #right-icon>
                        <span class="field-tip required">{{ regVoteInfo.img_type == 1 ? '必填' : '选填' }}//公开</span>
                    </template>
                </van-cell>

                <div class="upload-wrapper">
                    <van-uploader v-model="voteInfo.imgs" :max-size="20 * 1024 * 1024" :after-read="afterReadImage"
                        :max-count="10" preview-size="3.9rem" @oversize="onImgOversize">
                        <div class="upload-box">
                            <van-icon name="plus" size="24" />
                            <span>最大支持20M</span>
                        </div>
                    </van-uploader>
                </div>
            </van-cell-group>
        </div> -->

        <div v-if="isAdmin" class="admin-mock-form">
            <van-cell-group>
                <van-cell title="模拟案例设置" label="仅管理员可见，提交后将创建模拟案例">
                    <template #right-icon>
                        <span class="field-tip required">管理员模式</span>
                    </template>
                </van-cell>
                <van-field v-model="mockForm.mock_nickname" label="昵称" placeholder="请输入模拟用户昵称" />
                <van-field v-model="mockForm.mock_chain_name" label="机构名称" placeholder="请输入模拟机构名称" />
                <van-cell title="头像">
                    <template #right-icon>
                        <van-uploader v-model="mockAvatarFiles" :max-size="20 * 1024 * 1024" :after-read="afterReadMockAvatar"
                            :max-count="1" preview-size="2rem" @oversize="onImgOversize" @delete="onMockAvatarDelete" />
                    </template>
                </van-cell>
            </van-cell-group>
        </div>

        <div v-for="item in regList" :key="item.id">

            <!-- 案例名称 -->
            <van-cell-group v-if="item.type == 3">
                <van-field v-model="item.answer" :label="item.title" placeholder="请输入内容">
                    <template #right-icon>
                        <span class="field-tip required">{{ item.require_type == 1 ? '必填' : '选填' }}/{{ item.public_type ==
                            1 ? '公开' : '不公开'}}</span>
                    </template>
                </van-field>
            </van-cell-group>

            <!-- 案例描述 -->
            <van-cell-group v-else-if="item.type == 4">
                <van-cell :title="item.title">
                    <template #right-icon>
                        <span class="field-tip required">{{ item.require_type == 1 ? '必填' : '选填' }}/{{ item.public_type ==
                            1 ? '公开' : '不公开'}}</span>
                    </template>
                </van-cell>
                <van-field v-model="item.answer" label="" type="textarea" rows="4" autosize placeholder="请输入内容">
                </van-field>
            </van-cell-group>


            <!-- 上传图片 -->
            <van-cell-group v-else-if="item.type == 5">
                <van-cell :title="item.title">
                    <template #right-icon>
                        <span class="field-tip required">{{ item.require_type == 1 ? '必填' : '选填' }}/{{ item.public_type ==
                            1 ? '公开' : '不公开'}}</span>
                    </template>
                </van-cell>

                <div class="upload-wrapper">
                    <van-uploader v-model="item.answer" :max-size="20 * 1024 * 1024" :after-read="afterReadImage"
                        :max-count="10" preview-size="3.9rem" @oversize="onImgOversize">
                        <div class="upload-box">
                            <van-icon name="plus" size="24" />
                            <span>最大支持20M</span>
                        </div>
                    </van-uploader>
                </div>
            </van-cell-group>


            <van-cell-group v-else-if="item.type == 2">
                <van-cell :title="item.title">
                    <template #right-icon>
                        <span class="field-tip required">{{ item.require_type == 1 ? '必填' : '选填' }}/{{ item.public_type ==
                            1 ? '公开' : '不公开'}}</span>
                    </template>
                </van-cell>
                <van-field name="checkboxGroup" label="">
                    <template #input>
                        <van-checkbox-group v-model="item.answer" direction="horizontal" checked-color="#0AC97A">
                            <van-checkbox class="checkbox-item" :name="answer" shape="square" v-for="answer in item.answers" :key="answer">{{
                                answer }}</van-checkbox>
                        </van-checkbox-group>
                    </template>
                </van-field>
            </van-cell-group>

            <van-cell-group v-else-if="item.type == 1">
                <van-cell :title="item.title">
                    <template #right-icon>
                        <span class="field-tip required">{{ item.require_type == 1 ? '必填' : '选填' }}/{{ item.public_type ==
                            1 ? '公开' : '不公开'}}</span>
                    </template>
                </van-cell>
                <van-field name="radio" label="">
                    <template #input>
                        <van-radio-group v-model="item.answer" direction="horizontal"  checked-color="#0AC97A">
                            <van-radio class="radio-item" :name="answer" v-for="answer in item.answers" :key="answer">{{ answer
                                }}</van-radio>
                        </van-radio-group>
                    </template>
                </van-field>
            </van-cell-group>







            <!-- 上传视频 -->
            <van-cell-group v-else-if="item.type == 6">
                <van-cell :title="item.title">
                    <template #right-icon>
                        <span class="field-tip required">{{ item.require_type == 1 ? '必填' : '选填' }}/{{ item.public_type ==
                            1 ? '公开' : '不公开'}}</span>
                    </template>
                </van-cell>

                <div class="video-wrapper">
                    <van-uploader v-model="item.answer.video" accept="video/*" :max-size="200 * 1024 * 1024"
                        :max-count="1" :after-read="afterReadVideo" @oversize="onVideoOversize">
                        <div class="video-box dashed">
                            <van-icon name="play-circle-o" size="26" />
                            <div>添加视频</div>
                            <div class="tip">最大支持200M</div>
                        </div>
                    </van-uploader>

                    <div class="video-box dashed video-cover">
                        <div class="upload-wrapper">
                            <van-uploader v-model="item.answer.img" :max-size="20 * 1024 * 1024"
                                :after-read="afterReadImage" :max-count="1" preview-size="2.5rem"
                                @oversize="onImgOversize">
                                <div class="upload-box">
                                    <van-icon name="plus" size="24" />
                                    <span>点击选择封面</span>
                                </div>
                            </van-uploader>
                        </div>
                    </div>
                </div>
            </van-cell-group>



            <div class="empty-div"></div>
        </div>

        <!-- <div class="submit-btn disabled" disabled>已报名成功</div> -->

        <div class="submit-btn" :class="{ disabled: submitting }" @click="submitInfo"> 保存</div>

         <van-popup v-model:show="showNoStartPop" class="red-packet-pop" :close-on-click-overlay="false">
            <img :src="noStartImg" />
        </van-popup>
    </div>

</template>


<script lang="ts" setup>

import { onMounted, onBeforeUnmount, ref, getCurrentInstance } from "vue"
import { uploadToOSS } from '../../js/utils/ossUpload'


import { useRouter } from 'vue-router'
import { showToast, setToastDefaultOptions, showDialog } from "vant";
import { setQrSession, getQrSession } from '@/js/utils/qrSession';
import { activityInfoStatus } from '@/constants/ActivityInfoStatus'

const { currentRoute } = useRouter();
const route = currentRoute.value;
const router = useRouter()

const { proxy } = getCurrentInstance()


const aid = ref("")
const aType = ref(1)

const isAdmin = ref(false)
const wantAdmin = ref(false)
const submitting = ref(false)
const caseId = ref("")
const mockForm = ref({
    mock_avatar: '',
    mock_nickname: '',
    mock_chain_name: '',
})
const mockAvatarFiles = ref([])



const regList = ref([
    {
        answers: [],
        id: '',
        title: '',
        public_type: 1,
        require_type: 2,
        type: 1
    }

])

const regVoteInfo = ref({
    name_type: 3,
    info_type: 3,
    img_type: 3,
})

const voteInfo = ref({
    name: '',
    info: '',
    imgs: [],
})

const showNoStartPop=ref(false)
const noStartImg = ref('')

setToastDefaultOptions({ duration: 3000 });

const onImgOversize = () => {
    showToast('图片大小不能超过20M')
}

const onVideoOversize = () => {
    showToast('视频大小不能超过200M')
}

const selectCover = () => {
    showToast('选择视频封面')
}

const onMockAvatarDelete = () => {
    mockForm.value.mock_avatar = ''
}

const afterReadMockAvatar = async (file) => {
    file.status = 'uploading'
    file.message = '上传中 0%'
    try {
        const url = await uploadToOSS(file.file, {
            dir: 'vote-img',
            dirs: ['vote-img', 'vote-video'],
            domain: proxy.$config.domain,
            onProgress: (p) => {
                file.message = `上传中 ${p}%`
            }
        })
        file.status = 'done'
        file.message = '上传成功'
        mockForm.value.mock_avatar = url
    } catch (error) {
        file.status = 'failed'
        file.message = '上传失败'
        showToast('头像上传失败')
    }
}


const afterReadImage = async (file) => {
    // console.log('获取新的', file.name, regList.value)
    file.status = 'uploading'
    file.message = '上传中 0%'

    try {
        const url = await uploadToOSS(file.file, {
            dir: `vote-img`,
            dirs: ['vote-img', 'vote-video'],
            domain: proxy.$config.domain,
            onProgress: (p) => {
                file.message = `上传中 ${p}%`
            }
        })
        file.status = 'done'
        file.url = url
        file.content = ''
    } catch (e) {
        // console.log(e)
        file.status = 'failed'
        file.message = '上传失败'
    }
}

const afterReadVideo = async (file) => {
    file.status = 'uploading'
    file.message = '上传中 0%'

    try {
        const url = await uploadToOSS(file.file, {
            dir: `vote-video`,
            dirs: ['vote-img', 'vote-video'],
            domain: proxy.$config.domain,
            onProgress: (p) => {
                file.message = `上传中 ${p}%`
            }
        })

        file.status = 'done'
        file.url = url
        file.content = ''
    } catch (e) {
        console.log(e)
        file.status = 'failed'
        file.message = '上传失败'
    }
}



// 绑定手机号确定按钮
function submitInfo() {
    if (isAdmin.value) {
        if (!mockForm.value.mock_nickname) {
            showToast('请输入模拟用户昵称')
            return false
        }
        if (!mockForm.value.mock_avatar) {
            showToast('请上传模拟用户头像')
            return false
        }
    }
    // if (regVoteInfo.value.name_type == 1 && !voteInfo.value.name) {
    //     showToast('请填写案例名称')
    //     return
    // }
    // if (regVoteInfo.value.info_type == 1 && !voteInfo.value.info) {
    //     showToast('案例说明')
    //     return
    // }
    // if (regVoteInfo.value.img_type == 1 && !voteInfo.value.imgs.length) {
    //     showToast('请上传案例图片')
    //     return
    // }
    let submitValue = {}
    // regList.value.forEach(item => {
    //     console.log('item', item)
    //     // if (item.type == 1) {
    //     //     submitValue.push({
    //     //         id: item.id,
    //     //         type: item.type,
    //     //         answer: item.answer
    //     //     })
    //     // } else if (item.type == 2) {
    //     //     submitValue.push({
    //     //         id: item.id,
    //     //         type: item.type,
    //     //         answer: item.answer
    //     //     })
    //     // } else if (item.type == 3) {}
    // });
    for (let i = 0; i < regList.value.length; i++) {
        const item = regList.value[i];
        if (item.type == 1) { // 单选
            if (item.require_type == 1 && (!item.answer || !item.answer.trim())) {
                showToast("请先选择" + item.title);
                return false;
            }
            if (item.answer && item.answer.trim()) {
                submitValue[item.id] = [item.answer]
            }
        } else if (item.type == 2) { // 多选
            if (item.require_type == 1 && (!item.answer || item.answer.length < 1)) {
                showToast("请至少选择一项" + item.title);
                return false;
            }
            if (item.answer && item.answer.length > 0) {
                submitValue[item.id] = [...item.answer] // 确保返回的是字符串数组
            }
        } else if (item.type == 3) { // 文本输入
            if (item.require_type == 1 && (!item.answer || !item.answer.trim())) {
                showToast("请输入" + item.title);
                return false;
            }
            if (item.answer && item.answer.trim()) {
                submitValue[item.id] = [item.answer]
            }
        } else if (item.type == 4) { // 文本域
            if (item.require_type == 1 && (!item.answer || !item.answer.trim())) {
                showToast("请输入" + item.title);
                return false;
            }
            if (item.answer && item.answer.trim()) {
                submitValue[item.id] = [item.answer]
            }
        } else if (item.type == 5) { // 图片上传
            if (item.require_type == 1 && (!item.answer || item.answer.length === 0)) {
                showToast("请上传" + item.title);
                return false;
            }
            if (item.answer && item.answer.length > 0) {
                let urls = []
                for (let j = 0; j < item.answer.length; j++) {
                    const file = item.answer[j];
                    if (file.url) {
                        urls.push(file.url)
                    } else {
                        showToast("请等待图片上传完：" + item.title);
                        return false;
                    }
                }
                submitValue[item.id] = urls
            }
        } else if (item.type == 6) { // 视频上传
            if (item.require_type == 1) { // 必填：验证视频和封面都存在
                if (!item.answer.video || item.answer.video.length === 0
                    || !item.answer.img || item.answer.img.length === 0) {
                    showToast("请上传" + item.title);
                    return false;
                }
            } else { // 非必填：如果有视频，则必须有封面
                if (item.answer.video && item.answer.video.length > 0) { // 如果有视频
                    if (!item.answer.img || item.answer.img.length === 0) { // 检查是否有封面
                        showToast("请上传视频封面");
                        return false;
                    }
                }
            }

            // 只有当视频和封面都存在时才添加到提交数据中
            if (item.answer && item.answer.video && item.answer.video.length > 0 && item.answer.img && item.answer.img.length > 0) {
                const videoUrl = item.answer.video[0].url;
                const coverUrl = item.answer.img[0].url;
                submitValue[item.id] = [videoUrl, coverUrl]
            }
        }
        // console.log('item', item);
        // if (item.type == 1) {
        //     if (!item.answer.trim()) {
        //         showToast("请输入" + item.title);
        //         return false;
        //     }
        // } else if (item.type == 2) {
        //     if (!item.answer.trim()) {
        //         showToast("请输入" + item.title);
        //     }
        // }
    }
    // console.log('submitInfo', submitValue);
    // const isCheckBase = regInfo.value.display_type == 1 || regInfo.value.display_type == 2
    // const isCheckChain = regInfo.value.display_type == 1 || regInfo.value.display_type == 3 || regInfo.value.display_type == 4
    // if (!regInfo.value.name.trim() && isCheckBase) {
    //     showToast("请输入姓名");
    //     return false;
    // }

    // if (!regInfo.value.chain_name.trim() && isCheckChain) {
    //     showToast("请输入选择连锁");
    //     return false;
    // }

    // if (!regInfo.value.chain_id && isCheckChain) {
    //     showToast("请输入选择连锁");
    //     return false;
    // }

    // if (!regInfo.value.store_name.trim() && isCheckChain) {
    //     showToast("请选择门店");
    //     return false;
    // }

    // if (!regInfo.value.store_uid && isCheckChain) {
    //     showToast("请选择门店");
    //     return false;
    // }

    // if (isCheckBase && !checkMobile()) {
    //     return;
    // }
    // if (isCheckBase && !checkCode()) {
    //     return;
    // }
    // if (typeof regInfo.value.store_adcode == 'string') {
    //     regInfo.value.store_adcode = parseInt(regInfo.value.store_adcode)
    // }

    if (submitting.value) {
        return
    }
    submitting.value = true

    let ctid = getQrSession({
    bindType: 'vote', 
    activityId: aid.value, 
    appKey: proxy.$config.appKey
})?.inviteCode || ''



    proxy.$axios.post(proxy.$config.domain + "Vote/TopicSave", {
        type: aType.value,
        id: aid.value,
        // vote_info: voteInfo.value,
        answers: submitValue,
        ctid: ctid,
        admin: isAdmin.value ? 1 : 0,
        mock_avatar: isAdmin.value ? mockForm.value.mock_avatar : '',
        mock_nickname: isAdmin.value ? mockForm.value.mock_nickname : '',
        mock_chain_name: isAdmin.value ? mockForm.value.mock_chain_name : '',
        case_id: caseId.value || '',
    }, { toJSON: true }).then(response => {
        // this.showLoading = false;
        if (response.data.code === 200) {
            const d = response.data.data
            // 保存后端返回的案例 id，供后续问卷步骤或再次编辑复用
            if (d.case_id) {
                caseId.value = d.case_id
            }
            showToast('保存成功！')

            setTimeout(() => {
                if (d.topic_type == 1) {
                    aType.value = 2
                    getRegInfo()
                } else {
                    router.replace({
                        name: 'VoteVote', query: {
                            id: aid.value,
                        }
                    })
                }
                submitting.value = false
            }, 1000)

        } else {
            showToast(response.data.msg ? response.data.msg : '保存失败');
            submitting.value = false
            // self.prevent = false;
        }
    }).catch(error => {
        showToast("保存失败！");
        submitting.value = false
        // this.showLoading = false;
        // self.prevent = false;
    });
}



function getRegInfo() {
    let url = proxy.$config.domain + 'Vote/RegInfo?type=' + aType.value + '&id=' + aid.value
    if (wantAdmin.value) {
        url += '&admin=1'
    }
    if (caseId.value) {
        url += '&case_id=' + caseId.value
    }
    proxy.$axios.get(url).then(response => {
        if (response.data.code === 200) {
            isAdmin.value = wantAdmin.value && !!response.data.data.is_admin
            if (response.data.data.vote_user_id && !isAdmin.value) {
                router.replace({ name: 'VoteDetail', query: { vote_id: aid.value, id : response.data.data.vote_user_id } })
            }
            const d = response.data.data.vote_info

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
                    router.replace({ name: 'UserReg', query: { id: aid.value , page: 'VoteReg', 
                        auth_type: d.auth_type } })
                });

                return
            } else if (d.status == activityInfoStatus.ActivityInfoStatusAuth) {
                showDialog({
                    message: '认证成功后才能参加活动哦',
                    confirmButtonText: '去个人中心',
                }).then(() => {
                    router.replace({ name: 'UserMine', query: { id: aid.value , page: 'VoteReg' } })
                });

                return
            } else if (d.status == activityInfoStatus.ActivityInfoStatusNeedInfo) {
                showDialog({
                    message: '请完善注册信息',
                    confirmButtonText: '去完善',
                }).then(() => {
                    router.replace({ name: 'UserReg', query: { id: aid.value, page: 'VoteReg', auth_type: d.auth_type } })
                });

                return
            } else if (d.status == activityInfoStatus.ActivityInfoStatusLimitAuth) {
                showDialog({
                    message: d.tip_img,
                    showConfirmButton: false,
                })

                return
            } else if (d.status == activityInfoStatus.ActivityInfoStatusLimitChain) {
                showDialog({
                    message: '仅限指定连锁参加，你暂未获得活动参与权限！',
                    confirmButtonText: '去学习中心',
                }).then(() => {
                    router.replace({ name: 'VoteVote', query: { id: aid.value } })
                });

                return
            }   else if (d.status == 3 || d.status == 5 || d.status == 6) {
                showNoStartPop.value = true
                noStartImg.value = d.tip_img
                return
            } else {
            }


            regVoteInfo.value = response.data.data.vote_info
            regList.value = response.data.data.list || []

            // 修改已有模拟案例时，拉取原案例数据预填表单
            if (caseId.value && isAdmin.value) {
                prefillCase()
            }
        } else {
            router.replace({ path: '/404', query: { msg:response.data.msg ? response.data.msg : '请求失败'} })
        }
    })
        .catch(error => {
            router.replace({ path: '/404', query: { msg:'网络连接错误，请刷新重试' } })
        });
}

function prefillCase() {
    proxy.$axios.get(proxy.$config.domain + 'Vote/Detail?vote_id=' + aid.value + '&id=' + caseId.value).then(response => {
        if (response.data.code !== 200) {
            showToast(response.data.msg ? response.data.msg : '案例信息加载失败')
            return
        }
        const d = response.data.data
        const u = d.vote_user_info
        if (u) {
            if (u.nickname) mockForm.value.mock_nickname = u.nickname
            if (u.avatar) {
                mockForm.value.mock_avatar = u.avatar
                mockAvatarFiles.value = [{ url: u.avatar, status: 'done', message: '上传成功' }]
            }
            if (u.chainName) mockForm.value.mock_chain_name = u.chainName
        }
        // 回填系统字段（案例名称/简介/图片）
        for (const item of regList.value) {
            if (item.id === -1 && u) item.answer = u.vote_name || ''
            if (item.id === -2 && u) item.answer = u.info || ''
            if (item.id === -3 && u) {
                const imgs = (u.imgs || '').split(',').filter(x => x)
                item.answer = imgs.map(url => ({ url: url }))
            }
        }
        // 按题目 id 回填已有答案
        if (d.list && d.list.length) {
            for (const item of regList.value) {
                const saved = d.list.find(x => x.id === item.id)
                if (saved && saved.answer !== undefined && saved.answer !== null) {
                    item.answer = saved.answer
                }
            }
        }
    }).catch(() => {
        showToast('案例信息加载失败')
    })
}


onMounted(() => {
    let id = route.query.id
    if (id && typeof id === 'string') {
        aid.value = id
    }

    let ctype = route.query.type
    if (ctype && ctype == '2') {
        aType.value = 2
    }

    let admin = route.query.admin
    if (admin && admin == '1') {
        wantAdmin.value = true
    }

    let cid = route.query.case_id
    if (cid && typeof cid === 'string') {
        caseId.value = cid
        // 保持 type=1 加载完整的系统字段与原答案，仅靠 case_id 让后端复用原案例
        wantAdmin.value = true
    }
    // console.log('ctype', ctype, aType.value);

    let ctid = route.query.ctid
    if (ctid && typeof ctid === 'string') {
        // 在任何页面获取到邀请码时
        setQrSession(ctid, 'vote', aid.value, proxy.$config.appKey);

    }

    getRegInfo()


})


onBeforeUnmount(() => {

})
</script>
<style lang="scss" scoped>
.admin-mock-form {
    background: #fff;
    margin-bottom: 0.3rem;
    border-radius: 0.16rem;
}
.main-content {
    padding-bottom: 1.45rem;

    background: #F9FAFA;
}

.main-content.empty {
    background: #fff;
}

.vote-reg {
    width: 10rem;
    // height: 21.28rem;
    min-height: 100vh;
    background: #F7F7F7;
    padding: 0.375rem 0.375rem 1.5rem 0.375rem;

    // van-cell-group {
    //     margin: 0.0125rem;
    // }
    .empty-div {
        height: 0.4rem;

    }

    .field-tip {
        font-size: 0.32rem;
        color: #999;
    }

    .field-tip.required {
        color: #0AC97A;
    }

    .upload-wrapper {
        padding: 0.32rem;
        background: #FFF;
    }

    .upload-box {
        width: 2.6rem;
        height: 2.6rem;
        background: #f2f3f5;
        border-radius: 0.16rem;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        color: #999;
        font-size: 0.32rem;
    }

    .video-wrapper {
        display: flex;
        gap: 0.32rem;
        padding: 0.32rem;
        background: #FFF;
    }

    .video-box {
        flex: 1;
        height: 3.2rem;
        width: 5rem;
        min-width: 5rem;
        border-radius: 0.16rem;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-size: 0.34rem;
        color: #666;
    }

    .video-box.dashed {
        border: 1px dashed #ccc;
        padding: .2rem;
    }

    .video-box.video-cover {
        width: 3rem;
        flex: 0;
        min-width: 3rem;
    }

    .video-box .tip {
        font-size: 0.32rem;
        color: #999;
        margin-top: 4px;
    }

    .footer {
        position: fixed;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 0.32rem;
        background: #fff;
    }

    .submit-btn {
        background: #0AC97A;
        border-radius: 0.27rem;
        margin: .7rem 0.375rem;
        height: 1.33rem;
        font-size: 0.43rem;
        color: #FFFFFF;
        text-align: center;
        line-height: 1.33rem;
    }

    .submit-btn.disabled {
        background: #BBB;

    }
    .checkbox-item {
        margin-bottom: 0.5rem;
        margin-right: 0.5rem;
    }
    .radio-item {
        margin-bottom: 0.5rem;
        margin-right: 0.5rem;
    }




}
</style>