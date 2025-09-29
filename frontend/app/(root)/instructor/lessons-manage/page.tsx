import CreateLessons from "@/components/instructor/CreateLessons";
import ProgressAssign from "@/components/instructor/ProgressAssign";
import { SortSelect } from "@/components/SortSelect";
import { Input } from "@/components/ui/input";
import { LessonPropTypes } from "@/constants/type";
import { getAllLessons } from "@/lib/queries";

const LessonsManage = async () => {
  const lessons = await getAllLessons();
  return (
    <div className="flex flex-col h-full">
      <div className="border mx-24 my-5 rounded-lg p-5 h-11/12 ">
        <div className="text-2xl font-semibold py-2">Manage Lessons</div>
        <div className="flex flex-row justify-between items-center py-3">
          <div className="font-semibold">{`${lessons.length} Lessons`}</div>
          <div className="flex flex-row gap-2 mr-4">
            <CreateLessons />
            <Input placeholder="Search" />
            <SortSelect />
          </div>
        </div>
        <div className="flex flex-row py-4 bg-gray-100 text-gray-600 justify-between mr-4">
          <div className="w-3/12 text-center ">Title</div>
          <div className="w-3/12 text-center ">Description</div>
          <div className="w-2/12 text-center ">Assign</div>
          <div className="w-2/12 text-center ">Done</div>
          <div className="w-2/12 text-center">Detail</div>
        </div>
        <div className="h-[24rem] overflow-scroll overflow-x-hidden w-full">
          {lessons.length > 0 ? (
            lessons.map((item: LessonPropTypes, index: number) => (
              <div
                className="flex flex-row items-center py-3 text-gray-700 font-semibold border-b  justify-between"
                key={index}
              >
                <div className="w-3/12 text-center ">{item.title}</div>
                <div className="w-3/12 text-center ">{item.description}</div>
                <div className="w-2/12 text-center">
                  {item?.studentPhone ? item?.studentPhone?.length : 0} student
                </div>
                <div className="w-2/12 text-center">
                  {item?.done ? item?.done?.length : 0} student
                </div>
                <div className="w-2/12 text-center">
                  <ProgressAssign lessons={item} />
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col justify-center items-center h-full">
              No lesson, please assign one.
            </div>
            // <div className="flex flex-col justify-center items-center h-full">
            //   Please wait, your lesson is loading
            //   <Image
            //     src="/icons/loading.svg"
            //     alt="loading"
            //     height={50}
            //     width={50}
            //   ></Image>
            // </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LessonsManage;
