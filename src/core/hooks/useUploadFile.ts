import { ProjectFileDirectoryEnums } from '@/types/enums.d'
import { ref } from 'vue'
import { getFileSuffix } from '@/utils/common'
import { generatePolicySignatureAPI } from '@/https/component'
export const useUploadFile = (fileDirectory: ProjectFileDirectoryEnums) => {
  /**
   * 验证文件
   * @param fileName 文件名称
   * @returns
   */
  const verifyFile = (fileName: string): boolean => {
    return /\.(png|jpg|jpeg|mp4)$/.test(fileName.toLowerCase())
  }

  /**
   * 验证图片文件
   * @param fileName 文件名称
   * @returns
   */
  const verifyVideo = (fileName: string): boolean => {
    return /\.(mp4|avi)$/.test(fileName.toLowerCase())
  }

  const isUploading = ref<boolean>(false)
  const httpUploadFile = async (tempFilePaths: any): Promise<string> => {
    isUploading.value = true
    const fileSuffix: any = getFileSuffix(tempFilePaths)
    const {
      accessId,
      signature,
      policy,
      fileKey: key,
      host,
    } = await generatePolicySignatureAPI({
      fileDirectory,
      fileSuffix,
    })

    return new Promise((resolve, reject) => {
      uni.uploadFile({
        url: host,
        filePath: tempFilePaths,
        name: 'file',
        formData: {
          OSSAccessKeyId: accessId,
          key,
          policy,
          signature,
        },
        success: (res) => {
          if (res.statusCode === 204) {
            resolve(key)
          } else {
            reject(res)
          }
        },
        fail: (res) => {
          reject(res)
        },
        complete: () => {
          isUploading.value = false
        },
      })
    })
  }

  const uploadImg = () => {
    return new Promise((resolve, reject) => {
      uni.chooseImage({
        count: 1, //默认9
        sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
        // sourceType: ['album'], //从相册选择
        success: async (chooseImageRes) => {
          const tempFilePaths = chooseImageRes.tempFilePaths as string[]
          httpUploadFile(tempFilePaths[0])
            .then((res: any) => resolve(res))
            .catch((e: any) => reject(e))
        },
        fail: (e) => {
          reject(e)
        },
      })
    })
  }

  return {
    httpUploadFile,
    uploadImg,
    isUploading,
  }
}
