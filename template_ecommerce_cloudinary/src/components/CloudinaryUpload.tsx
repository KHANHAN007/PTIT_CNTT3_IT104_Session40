import { useState, useEffect } from 'react';
import { Upload, Button, Image, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import type { UploadRequestOption } from 'rc-upload/lib/interface';
import axios from 'axios';

interface CloudinaryUploadProps {
    value?: string;
    onChange?: (url: string) => void;
}

function CloudinaryUpload({ value, onChange }: CloudinaryUploadProps) {
    const [loading, setLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState<string>(value || '');

    useEffect(() => {
        setImageUrl(value || '');
    }, [value]);

    const uploadToCloudinary = async (file: File) => {
        const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
        const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

        console.log('Environment variables:', {
            cloudName,
            uploadPreset
        });

        if (!cloudName || !uploadPreset) {
            throw new Error(`Missing environment variables: cloudName=${cloudName}, uploadPreset=${uploadPreset}`);
        }

        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', uploadPreset);

        const url = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;
        console.log('Upload URL:', url);

        try {
            const res = await axios.post(url, formData);
            console.log('Upload success:', res.data);
            return res.data.secure_url;
        } catch (error) {
            console.error('Error uploading to Cloudinary:', error);
            if (axios.isAxiosError(error)) {
                console.error('Response data:', error.response?.data);
            }
            throw error;
        }
    };

    const handleUpload = async (options: UploadRequestOption) => {
        setLoading(true);
        const { file, onSuccess, onError } = options;
        try {
            const url = await uploadToCloudinary(file as File);
            setImageUrl(url);
            onChange?.(url);
            message.success('Upload thành công!');
            if (onSuccess) {
                onSuccess({} as any);
            }
        } catch (error) {
            message.error('Upload thất bại!');
            if (onError) {
                onError(error as Error);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleRemove = () => {
        setImageUrl('');
        onChange?.('');
    };

    return (
        <div>
            {imageUrl ? (
                <div className="mb-2">
                    <Image src={imageUrl} width={100} className="mb-2" />
                    <div>
                        <Button size="small" danger onClick={handleRemove}>
                            Xóa ảnh
                        </Button>
                    </div>
                </div>
            ) : (
                <Upload
                    customRequest={handleUpload}
                    showUploadList={false}
                    accept="image/*"
                    maxCount={1}
                >
                    <Button icon={<UploadOutlined />} loading={loading}>
                        {loading ? 'Đang upload...' : 'Chọn ảnh'}
                    </Button>
                </Upload>
            )}
        </div>
    );
}

export default CloudinaryUpload;